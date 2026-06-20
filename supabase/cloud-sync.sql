create table if not exists public.user_app_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  settings jsonb not null default '{}'::jsonb,
  profile jsonb not null default '{}'::jsonb,
  stats jsonb not null default '{}'::jsonb,
  love_counter jsonb not null default '{}'::jsonb,
  revision bigint not null default 0,
  reset_at timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.user_app_data
  add column if not exists revision bigint not null default 0;

alter table public.user_app_data
  add column if not exists reset_at timestamptz;

create table if not exists public.user_app_mutations (
  user_id uuid not null references auth.users(id) on delete cascade,
  mutation_id text not null,
  mutation_type text not null,
  mutation_created_at timestamptz not null,
  applied_at timestamptz not null default now(),
  primary key (user_id, mutation_id)
);

create index if not exists user_app_mutations_user_applied_idx
  on public.user_app_mutations(user_id, applied_at desc);

alter table public.user_app_data enable row level security;
alter table public.user_app_mutations enable row level security;

drop policy if exists "Users can read their own app data" on public.user_app_data;
create policy "Users can read their own app data"
on public.user_app_data
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can insert their own app data" on public.user_app_data;
create policy "Users can insert their own app data"
on public.user_app_data
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can update their own app data" on public.user_app_data;
create policy "Users can update their own app data"
on public.user_app_data
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own app data" on public.user_app_data;
create policy "Users can delete their own app data"
on public.user_app_data
for delete
to authenticated
using (auth.uid() = user_id);

create or replace function public.apply_user_app_mutation(
  mutation_id text,
  mutation_type text,
  mutation_payload jsonb,
  mutation_created_at timestamptz
)
returns table (
  settings jsonb,
  profile jsonb,
  stats jsonb,
  love_counter jsonb,
  revision bigint,
  updated_at timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
declare
  current_user_id uuid;
  current_settings jsonb;
  current_profile jsonb;
  current_stats jsonb;
  current_love_counter jsonb;
  current_revision bigint;
  current_reset_at timestamptz;
  answered_ids text[];
  skipped_ids text[];
  favorite_ids text[];
  viewed_ids text[];
  history_items jsonb;
  event_value jsonb;
  deleted_event jsonb;
  latest_event jsonb;
  question_ids text[];
  progress_question_ids text[] := '{}'::text[];
  viewed_question_ids text[] := '{}'::text[];
  event_ids text[];
  question_id text;
  event_type text;
begin
  current_user_id := auth.uid();
  if current_user_id is null then
    raise exception 'Authentication is required';
  end if;
  if mutation_id is null or trim(mutation_id) = '' then
    raise exception 'Mutation id is required';
  end if;
  if mutation_created_at is null then
    raise exception 'Mutation timestamp is required';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(current_user_id::text, 0));

  insert into public.user_app_data (user_id)
  values (current_user_id)
  on conflict (user_id) do nothing;

  select
    data.settings,
    data.profile,
    data.stats,
    data.love_counter,
    data.revision,
    data.reset_at
  into
    current_settings,
    current_profile,
    current_stats,
    current_love_counter,
    current_revision,
    current_reset_at
  from public.user_app_data data
  where data.user_id = current_user_id
  for update;

  if exists (
    select 1
    from public.user_app_mutations applied
    where applied.user_id = current_user_id
      and applied.mutation_id = apply_user_app_mutation.mutation_id
  ) then
    return query
    select data.settings, data.profile, data.stats, data.love_counter, data.revision, data.updated_at
    from public.user_app_data data
    where data.user_id = current_user_id;
    return;
  end if;

  if current_reset_at is not null
    and mutation_type <> 'reset_all'
    and mutation_created_at <= current_reset_at
  then
    insert into public.user_app_mutations (
      user_id, mutation_id, mutation_type, mutation_created_at
    )
    values (
      current_user_id, mutation_id, mutation_type, mutation_created_at
    );

    return query
    select data.settings, data.profile, data.stats, data.love_counter, data.revision, data.updated_at
    from public.user_app_data data
    where data.user_id = current_user_id;
    return;
  end if;

  current_stats := jsonb_build_object(
    'answeredIds', coalesce(current_stats -> 'answeredIds', '[]'::jsonb),
    'skippedIds', coalesce(current_stats -> 'skippedIds', '[]'::jsonb),
    'favoriteIds', coalesce(current_stats -> 'favoriteIds', '[]'::jsonb),
    'viewedIds', coalesce(current_stats -> 'viewedIds', '[]'::jsonb),
    'history', coalesce(current_stats -> 'history', '[]'::jsonb)
  );

  if mutation_type = 'replace_settings' then
    current_settings := coalesce(mutation_payload -> 'settings', '{}'::jsonb);
  elsif mutation_type = 'replace_profile' then
    current_profile := coalesce(mutation_payload -> 'profile', '{}'::jsonb);
  elsif mutation_type = 'replace_stats' then
    current_stats := coalesce(mutation_payload -> 'stats', current_stats);
  elsif mutation_type = 'replace_love_counter' then
    current_love_counter :=
      coalesce(mutation_payload -> 'loveCounter', '{}'::jsonb)
      || jsonb_build_object(
        '_updatedAt',
        coalesce(mutation_payload ->> 'loveCounterUpdatedAt', mutation_created_at::text)
      );
  elsif mutation_type = 'stats_event' then
    event_value := mutation_payload -> 'event';
    if event_value is null
      or coalesce(event_value ->> 'id', '') = ''
      or coalesce(event_value ->> 'questionId', '') = ''
    then
      raise exception 'Invalid stats event';
    end if;

    question_id := event_value ->> 'questionId';
    event_type := event_value ->> 'type';

    select coalesce(array_agg(value), '{}'::text[])
    into answered_ids
    from jsonb_array_elements_text(current_stats -> 'answeredIds') as items(value);
    select coalesce(array_agg(value), '{}'::text[])
    into skipped_ids
    from jsonb_array_elements_text(current_stats -> 'skippedIds') as items(value);
    select coalesce(array_agg(value), '{}'::text[])
    into favorite_ids
    from jsonb_array_elements_text(current_stats -> 'favoriteIds') as items(value);
    select coalesce(array_agg(value), '{}'::text[])
    into viewed_ids
    from jsonb_array_elements_text(current_stats -> 'viewedIds') as items(value);

    if not question_id = any(viewed_ids) then
      viewed_ids := array_append(viewed_ids, question_id);
    end if;

    if event_type = 'answered' then
      if not question_id = any(answered_ids) then
        answered_ids := array_append(answered_ids, question_id);
      end if;
      select coalesce(array_agg(value), '{}'::text[]) into skipped_ids
      from unnest(skipped_ids) as items(value)
      where value <> question_id;
    elsif event_type = 'skipped' then
      if not question_id = any(skipped_ids) then
        skipped_ids := array_append(skipped_ids, question_id);
      end if;
      select coalesce(array_agg(value), '{}'::text[]) into answered_ids
      from unnest(answered_ids) as items(value)
      where value <> question_id;
    elsif event_type = 'favorite_added' then
      if not question_id = any(favorite_ids) then
        favorite_ids := array_append(favorite_ids, question_id);
      end if;
    elsif event_type = 'favorite_removed' then
      select coalesce(array_agg(value), '{}'::text[]) into favorite_ids
      from unnest(favorite_ids) as items(value)
      where value <> question_id;
    elsif event_type <> 'viewed' then
      raise exception 'Unsupported stats event type';
    end if;

    select coalesce(jsonb_agg(value order by position), '[]'::jsonb)
    into history_items
    from (
      select value, position
      from jsonb_array_elements(
        jsonb_build_array(event_value)
        || (
          select coalesce(jsonb_agg(existing.value order by existing.position), '[]'::jsonb)
          from jsonb_array_elements(current_stats -> 'history')
            with ordinality as existing(value, position)
          where existing.value ->> 'id' <> event_value ->> 'id'
        )
      ) with ordinality as combined(value, position)
      where position <= 200
    ) limited;

    current_stats := jsonb_build_object(
      'answeredIds', to_jsonb(answered_ids),
      'skippedIds', to_jsonb(skipped_ids),
      'favoriteIds', to_jsonb(favorite_ids),
      'viewedIds', to_jsonb(viewed_ids),
      'history', history_items
    );
  elsif mutation_type = 'reset_question_progress' then
    select coalesce(array_agg(value), '{}'::text[])
    into question_ids
    from jsonb_array_elements_text(coalesce(mutation_payload -> 'questionIds', '[]'::jsonb)) as items(value);

    select coalesce(jsonb_agg(value order by position), '[]'::jsonb)
    into history_items
    from jsonb_array_elements(current_stats -> 'history')
      with ordinality as items(value, position)
    where not (
      value ->> 'questionId' = any(question_ids)
      and value ->> 'type' in ('answered', 'skipped')
    );

    current_stats := jsonb_set(current_stats, '{history}', history_items);
    current_stats := jsonb_set(
      current_stats,
      '{answeredIds}',
      coalesce((
        select jsonb_agg(value)
        from jsonb_array_elements(current_stats -> 'answeredIds') as items(value)
        where value #>> '{}' <> all(question_ids)
      ), '[]'::jsonb)
    );
    current_stats := jsonb_set(
      current_stats,
      '{skippedIds}',
      coalesce((
        select jsonb_agg(value)
        from jsonb_array_elements(current_stats -> 'skippedIds') as items(value)
        where value #>> '{}' <> all(question_ids)
      ), '[]'::jsonb)
    );
  elsif mutation_type = 'delete_history_events' then
    select coalesce(array_agg(value), '{}'::text[])
    into event_ids
    from jsonb_array_elements_text(coalesce(mutation_payload -> 'eventIds', '[]'::jsonb)) as items(value);

    for deleted_event in
      select value
      from jsonb_array_elements(current_stats -> 'history') as items(value)
      where value ->> 'id' = any(event_ids)
    loop
      question_id := deleted_event ->> 'questionId';
      event_type := deleted_event ->> 'type';
      if event_type in ('answered', 'skipped') and not question_id = any(progress_question_ids) then
        progress_question_ids := array_append(progress_question_ids, question_id);
      end if;
      if event_type = 'viewed' and not question_id = any(viewed_question_ids) then
        viewed_question_ids := array_append(viewed_question_ids, question_id);
      end if;
    end loop;

    select coalesce(jsonb_agg(value order by position), '[]'::jsonb)
    into history_items
    from jsonb_array_elements(current_stats -> 'history')
      with ordinality as items(value, position)
    where value ->> 'id' <> all(event_ids);

    select coalesce(array_agg(value), '{}'::text[]) into answered_ids
    from jsonb_array_elements_text(current_stats -> 'answeredIds') as items(value)
    where value <> all(progress_question_ids);
    select coalesce(array_agg(value), '{}'::text[]) into skipped_ids
    from jsonb_array_elements_text(current_stats -> 'skippedIds') as items(value)
    where value <> all(progress_question_ids);
    select coalesce(array_agg(value), '{}'::text[]) into favorite_ids
    from jsonb_array_elements_text(current_stats -> 'favoriteIds') as items(value);
    select coalesce(array_agg(value), '{}'::text[]) into viewed_ids
    from jsonb_array_elements_text(current_stats -> 'viewedIds') as items(value)
    where value <> all(viewed_question_ids);

    foreach question_id in array progress_question_ids loop
      select value into latest_event
      from jsonb_array_elements(history_items) with ordinality as items(value, position)
      where value ->> 'questionId' = question_id
        and value ->> 'type' in ('answered', 'skipped')
      order by position
      limit 1;

      if latest_event ->> 'type' = 'answered' then
        answered_ids := array_append(answered_ids, question_id);
      elsif latest_event ->> 'type' = 'skipped' then
        skipped_ids := array_append(skipped_ids, question_id);
      end if;
      latest_event := null;
    end loop;

    foreach question_id in array viewed_question_ids loop
      if exists (
        select 1
        from jsonb_array_elements(history_items) as items(value)
        where value ->> 'questionId' = question_id
      ) then
        viewed_ids := array_append(viewed_ids, question_id);
      end if;
    end loop;

    current_stats := jsonb_build_object(
      'answeredIds', to_jsonb(answered_ids),
      'skippedIds', to_jsonb(skipped_ids),
      'favoriteIds', to_jsonb(favorite_ids),
      'viewedIds', to_jsonb(viewed_ids),
      'history', history_items
    );
  elsif mutation_type = 'clear_history' then
    current_stats := jsonb_build_object(
      'answeredIds', '[]'::jsonb,
      'skippedIds', '[]'::jsonb,
      'favoriteIds', current_stats -> 'favoriteIds',
      'viewedIds', '[]'::jsonb,
      'history', '[]'::jsonb
    );
  elsif mutation_type = 'reset_all' then
    current_settings := coalesce(mutation_payload #> '{snapshot,settings}', '{}'::jsonb);
    current_profile := coalesce(mutation_payload #> '{snapshot,profile}', '{}'::jsonb);
    current_stats := coalesce(mutation_payload #> '{snapshot,stats}', '{}'::jsonb);
    current_love_counter :=
      coalesce(mutation_payload #> '{snapshot,loveCounter}', '{}'::jsonb)
      || jsonb_build_object(
        '_updatedAt',
        coalesce(
          mutation_payload #>> '{snapshot,loveCounterUpdatedAt}',
          mutation_created_at::text
        )
      );
    current_reset_at := mutation_created_at;
  else
    raise exception 'Unsupported app mutation type: %', mutation_type;
  end if;

  update public.user_app_data data
  set settings = current_settings,
      profile = current_profile,
      stats = current_stats,
      love_counter = current_love_counter,
      revision = current_revision + 1,
      reset_at = current_reset_at,
      updated_at = now()
  where data.user_id = current_user_id;

  insert into public.user_app_mutations (
    user_id, mutation_id, mutation_type, mutation_created_at
  )
  values (
    current_user_id, mutation_id, mutation_type, mutation_created_at
  );

  return query
  select data.settings, data.profile, data.stats, data.love_counter, data.revision, data.updated_at
  from public.user_app_data data
  where data.user_id = current_user_id;
end;
$$;

revoke all on function public.apply_user_app_mutation(text, text, jsonb, timestamptz) from public;
grant execute on function public.apply_user_app_mutation(text, text, jsonb, timestamptz) to authenticated;
