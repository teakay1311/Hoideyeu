create table if not exists public.user_app_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  settings jsonb not null default '{}'::jsonb,
  profile jsonb not null default '{}'::jsonb,
  stats jsonb not null default '{}'::jsonb,
  love_counter jsonb not null default '{}'::jsonb,
  settings_updated_at timestamptz not null default 'epoch',
  profile_updated_at timestamptz not null default 'epoch',
  stats_updated_at timestamptz not null default 'epoch',
  love_counter_updated_at timestamptz not null default 'epoch',
  stats_clocks jsonb not null default '{"progress":{},"favorite":{},"viewed":{},"historyClearedAt":"1970-01-01T00:00:00.000Z"}'::jsonb,
  revision bigint not null default 0,
  reset_at timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.user_app_data
  add column if not exists revision bigint not null default 0;

alter table public.user_app_data
  add column if not exists reset_at timestamptz;

alter table public.user_app_data
  add column if not exists settings_updated_at timestamptz not null default 'epoch',
  add column if not exists profile_updated_at timestamptz not null default 'epoch',
  add column if not exists stats_updated_at timestamptz not null default 'epoch',
  add column if not exists love_counter_updated_at timestamptz not null default 'epoch',
  add column if not exists stats_clocks jsonb not null default '{"progress":{},"favorite":{},"viewed":{},"historyClearedAt":"1970-01-01T00:00:00.000Z"}'::jsonb;

update public.user_app_data
set settings_updated_at = case when settings_updated_at = 'epoch' and settings <> '{}'::jsonb then updated_at else settings_updated_at end,
    profile_updated_at = case when profile_updated_at = 'epoch' and profile <> '{}'::jsonb then updated_at else profile_updated_at end,
    stats_updated_at = case when stats_updated_at = 'epoch' and stats <> '{}'::jsonb then updated_at else stats_updated_at end,
    love_counter_updated_at = case when love_counter_updated_at = 'epoch' and love_counter <> '{}'::jsonb then updated_at else love_counter_updated_at end;

update public.user_app_data data
set stats_clocks = jsonb_build_object(
  'progress', coalesce((
    select jsonb_object_agg(question_id, data.stats_updated_at::text)
    from (
      select value as question_id from jsonb_array_elements_text(coalesce(data.stats -> 'answeredIds', '[]'::jsonb))
      union
      select value as question_id from jsonb_array_elements_text(coalesce(data.stats -> 'skippedIds', '[]'::jsonb))
    ) progress_ids
  ), '{}'::jsonb),
  'favorite', coalesce((
    select jsonb_object_agg(value, data.stats_updated_at::text)
    from jsonb_array_elements_text(coalesce(data.stats -> 'favoriteIds', '[]'::jsonb))
  ), '{}'::jsonb),
  'viewed', coalesce((
    select jsonb_object_agg(value, data.stats_updated_at::text)
    from jsonb_array_elements_text(coalesce(data.stats -> 'viewedIds', '[]'::jsonb))
  ), '{}'::jsonb),
  'historyClearedAt', coalesce(data.stats_clocks ->> 'historyClearedAt', '1970-01-01T00:00:00.000Z')
)
where data.stats_clocks -> 'progress' = '{}'::jsonb
  and data.stats_clocks -> 'favorite' = '{}'::jsonb
  and data.stats_clocks -> 'viewed' = '{}'::jsonb;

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

create or replace function public.user_stats_event_clock(
  clocks jsonb,
  history jsonb,
  clock_group text,
  target_question_id text
)
returns timestamptz
language sql
immutable
set search_path = public
as $$
  select greatest(
    coalesce(nullif(clocks #>> array[clock_group, target_question_id], '')::timestamptz, 'epoch'::timestamptz),
    coalesce((
      select max(nullif(item ->> 'timestamp', '')::timestamptz)
      from jsonb_array_elements(coalesce(history, '[]'::jsonb)) as entries(item)
      where item ->> 'questionId' = target_question_id
        and (
          (clock_group = 'progress' and item ->> 'type' in ('answered', 'skipped'))
          or (clock_group = 'favorite' and item ->> 'type' in ('favorite_added', 'favorite_removed'))
          or clock_group = 'viewed'
        )
    ), 'epoch'::timestamptz)
  );
$$;

-- PostgreSQL cannot replace a function when its OUT columns change.
drop function if exists public.apply_user_app_mutation(text, text, jsonb, timestamptz);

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
  settings_updated_at timestamptz,
  profile_updated_at timestamptz,
  stats_updated_at timestamptz,
  love_counter_updated_at timestamptz,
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
  current_settings_updated_at timestamptz;
  current_profile_updated_at timestamptz;
  current_stats_updated_at timestamptz;
  current_love_counter_updated_at timestamptz;
  current_stats_clocks jsonb;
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
  event_at timestamptz;
  incoming_updated_at timestamptz;
  dimension_clock_at timestamptz;
  history_cleared_at timestamptz;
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
    data.settings_updated_at,
    data.profile_updated_at,
    data.stats_updated_at,
    data.love_counter_updated_at,
    data.stats_clocks,
    data.revision,
    data.reset_at
  into
    current_settings,
    current_profile,
    current_stats,
    current_love_counter,
    current_settings_updated_at,
    current_profile_updated_at,
    current_stats_updated_at,
    current_love_counter_updated_at,
    current_stats_clocks,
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
    select data.settings, data.profile, data.stats, data.love_counter,
      data.settings_updated_at, data.profile_updated_at, data.stats_updated_at, data.love_counter_updated_at,
      data.revision, data.updated_at
    from public.user_app_data data
    where data.user_id = current_user_id;
    return;
  end if;

  if current_reset_at is not null
    and mutation_created_at <= current_reset_at
  then
    insert into public.user_app_mutations (
      user_id, mutation_id, mutation_type, mutation_created_at
    )
    values (
      current_user_id, mutation_id, mutation_type, mutation_created_at
    );

    return query
    select data.settings, data.profile, data.stats, data.love_counter,
      data.settings_updated_at, data.profile_updated_at, data.stats_updated_at, data.love_counter_updated_at,
      data.revision, data.updated_at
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
    incoming_updated_at := coalesce(nullif(mutation_payload ->> 'settingsUpdatedAt', '')::timestamptz, mutation_created_at);
    if incoming_updated_at > current_settings_updated_at then
      current_settings := coalesce(mutation_payload -> 'settings', '{}'::jsonb);
      current_settings_updated_at := incoming_updated_at;
    end if;
  elsif mutation_type = 'replace_profile' then
    incoming_updated_at := coalesce(nullif(mutation_payload ->> 'profileUpdatedAt', '')::timestamptz, mutation_created_at);
    if incoming_updated_at > current_profile_updated_at then
      current_profile := coalesce(mutation_payload -> 'profile', '{}'::jsonb);
      current_profile_updated_at := incoming_updated_at;
    end if;
  elsif mutation_type = 'replace_stats' then
    incoming_updated_at := coalesce(nullif(mutation_payload ->> 'statsUpdatedAt', '')::timestamptz, mutation_created_at);
    if incoming_updated_at > current_stats_updated_at then
      current_stats := coalesce(mutation_payload -> 'stats', current_stats);
      current_stats_updated_at := incoming_updated_at;
      current_stats_clocks := jsonb_build_object(
        'progress', '{}'::jsonb,
        'favorite', '{}'::jsonb,
        'viewed', '{}'::jsonb,
        'historyClearedAt', '1970-01-01T00:00:00.000Z'
      );
      for question_id in
        select distinct value
        from (
          select value from jsonb_array_elements_text(coalesce(current_stats -> 'answeredIds', '[]'::jsonb))
          union all
          select value from jsonb_array_elements_text(coalesce(current_stats -> 'skippedIds', '[]'::jsonb))
        ) progress_ids
      loop
        current_stats_clocks := jsonb_set(
          current_stats_clocks,
          array['progress', question_id],
          to_jsonb(incoming_updated_at::text),
          true
        );
      end loop;
      for question_id in select value from jsonb_array_elements_text(coalesce(current_stats -> 'favoriteIds', '[]'::jsonb)) loop
        current_stats_clocks := jsonb_set(current_stats_clocks, array['favorite', question_id], to_jsonb(incoming_updated_at::text), true);
      end loop;
      for question_id in select value from jsonb_array_elements_text(coalesce(current_stats -> 'viewedIds', '[]'::jsonb)) loop
        current_stats_clocks := jsonb_set(current_stats_clocks, array['viewed', question_id], to_jsonb(incoming_updated_at::text), true);
      end loop;
    end if;
  elsif mutation_type = 'replace_love_counter' then
    incoming_updated_at := coalesce(nullif(mutation_payload ->> 'loveCounterUpdatedAt', '')::timestamptz, mutation_created_at);
    if incoming_updated_at > current_love_counter_updated_at then
      current_love_counter :=
        coalesce(mutation_payload -> 'loveCounter', '{}'::jsonb)
        || jsonb_build_object('_updatedAt', incoming_updated_at::text);
      current_love_counter_updated_at := incoming_updated_at;
    end if;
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
    event_at := coalesce(nullif(event_value ->> 'timestamp', '')::timestamptz, mutation_created_at);
    history_cleared_at := coalesce(nullif(current_stats_clocks ->> 'historyClearedAt', '')::timestamptz, 'epoch');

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

    dimension_clock_at := public.user_stats_event_clock(
      current_stats_clocks,
      current_stats -> 'history',
      'viewed',
      question_id
    );
    if event_at > dimension_clock_at and event_at > history_cleared_at then
      if not question_id = any(viewed_ids) then
        viewed_ids := array_append(viewed_ids, question_id);
      end if;
      current_stats_clocks := jsonb_set(
        current_stats_clocks,
        array['viewed', question_id],
        to_jsonb(event_at::text),
        true
      );
    end if;

    if event_type in ('answered', 'skipped') then
      dimension_clock_at := public.user_stats_event_clock(current_stats_clocks, current_stats -> 'history', 'progress', question_id);
      if event_at > dimension_clock_at and event_at > history_cleared_at then
        select coalesce(array_agg(value), '{}'::text[]) into answered_ids
        from unnest(answered_ids) as items(value) where value <> question_id;
        select coalesce(array_agg(value), '{}'::text[]) into skipped_ids
        from unnest(skipped_ids) as items(value) where value <> question_id;
        if event_type = 'answered' then
          answered_ids := array_append(answered_ids, question_id);
        else
          skipped_ids := array_append(skipped_ids, question_id);
        end if;
        current_stats_clocks := jsonb_set(current_stats_clocks, array['progress', question_id], to_jsonb(event_at::text), true);
      end if;
    elsif event_type in ('favorite_added', 'favorite_removed') then
      dimension_clock_at := public.user_stats_event_clock(current_stats_clocks, current_stats -> 'history', 'favorite', question_id);
      if event_at > dimension_clock_at and event_at > history_cleared_at then
        select coalesce(array_agg(value), '{}'::text[]) into favorite_ids
        from unnest(favorite_ids) as items(value) where value <> question_id;
        if event_type = 'favorite_added' then
          favorite_ids := array_append(favorite_ids, question_id);
        end if;
        current_stats_clocks := jsonb_set(current_stats_clocks, array['favorite', question_id], to_jsonb(event_at::text), true);
      end if;
    elsif event_type <> 'viewed' then
      raise exception 'Unsupported stats event type';
    end if;

    select coalesce(jsonb_agg(value order by event_time desc, event_id desc), '[]'::jsonb)
    into history_items
    from (
      select value,
        coalesce(nullif(value ->> 'timestamp', '')::timestamptz, 'epoch') as event_time,
        value ->> 'id' as event_id
      from (
        select event_value as value
        where event_at > history_cleared_at
        union all
        select existing.value
        from jsonb_array_elements(current_stats -> 'history') as existing(value)
        where existing.value ->> 'id' <> event_value ->> 'id'
          and coalesce(nullif(existing.value ->> 'timestamp', '')::timestamptz, 'epoch') > history_cleared_at
      ) combined
      order by event_time desc, event_id desc
      limit 200
    ) limited;

    current_stats := jsonb_build_object(
      'answeredIds', to_jsonb(answered_ids),
      'skippedIds', to_jsonb(skipped_ids),
      'favoriteIds', to_jsonb(favorite_ids),
      'viewedIds', to_jsonb(viewed_ids),
      'history', history_items
    );
    current_stats_updated_at := greatest(current_stats_updated_at, event_at);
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
      and coalesce(nullif(value ->> 'timestamp', '')::timestamptz, 'epoch') <= mutation_created_at
    );

    current_stats := jsonb_set(current_stats, '{history}', history_items);
    foreach question_id in array question_ids loop
      dimension_clock_at := public.user_stats_event_clock(
        current_stats_clocks,
        current_stats -> 'history',
        'progress',
        question_id
      );
      if dimension_clock_at <= mutation_created_at then
        current_stats := jsonb_set(
          current_stats,
          '{answeredIds}',
          coalesce((select jsonb_agg(value) from jsonb_array_elements(current_stats -> 'answeredIds') items(value) where value #>> '{}' <> question_id), '[]'::jsonb)
        );
        current_stats := jsonb_set(
          current_stats,
          '{skippedIds}',
          coalesce((select jsonb_agg(value) from jsonb_array_elements(current_stats -> 'skippedIds') items(value) where value #>> '{}' <> question_id), '[]'::jsonb)
        );
        current_stats_clocks := jsonb_set(current_stats_clocks, array['progress', question_id], to_jsonb(mutation_created_at::text), true);
      end if;
    end loop;
    current_stats_updated_at := greatest(current_stats_updated_at, mutation_created_at);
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
      current_stats_clocks := jsonb_set(
        current_stats_clocks,
        array['progress', question_id],
        to_jsonb(greatest(
          mutation_created_at,
          coalesce(nullif(latest_event ->> 'timestamp', '')::timestamptz, 'epoch')
        )::text),
        true
      );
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
      current_stats_clocks := jsonb_set(
        current_stats_clocks,
        array['viewed', question_id],
        to_jsonb(mutation_created_at::text),
        true
      );
    end loop;

    current_stats := jsonb_build_object(
      'answeredIds', to_jsonb(answered_ids),
      'skippedIds', to_jsonb(skipped_ids),
      'favoriteIds', to_jsonb(favorite_ids),
      'viewedIds', to_jsonb(viewed_ids),
      'history', history_items
    );
    current_stats_updated_at := greatest(current_stats_updated_at, mutation_created_at);
  elsif mutation_type = 'clear_history' then
    select coalesce(jsonb_agg(value order by position), '[]'::jsonb)
    into history_items
    from jsonb_array_elements(current_stats -> 'history') with ordinality as items(value, position)
    where coalesce(nullif(value ->> 'timestamp', '')::timestamptz, 'epoch') > mutation_created_at;

    current_stats := jsonb_build_object(
      'answeredIds', coalesce((
        select jsonb_agg(value)
        from jsonb_array_elements(current_stats -> 'answeredIds') items(value)
        where public.user_stats_event_clock(current_stats_clocks, current_stats -> 'history', 'progress', value #>> '{}') > mutation_created_at
      ), '[]'::jsonb),
      'skippedIds', coalesce((
        select jsonb_agg(value)
        from jsonb_array_elements(current_stats -> 'skippedIds') items(value)
        where public.user_stats_event_clock(current_stats_clocks, current_stats -> 'history', 'progress', value #>> '{}') > mutation_created_at
      ), '[]'::jsonb),
      'favoriteIds', current_stats -> 'favoriteIds',
      'viewedIds', coalesce((
        select jsonb_agg(value)
        from jsonb_array_elements(current_stats -> 'viewedIds') items(value)
        where public.user_stats_event_clock(current_stats_clocks, current_stats -> 'history', 'viewed', value #>> '{}') > mutation_created_at
      ), '[]'::jsonb),
      'history', history_items
    );
    current_stats_clocks := jsonb_set(
      current_stats_clocks,
      '{historyClearedAt}',
      to_jsonb(greatest(
        coalesce(nullif(current_stats_clocks ->> 'historyClearedAt', '')::timestamptz, 'epoch'),
        mutation_created_at
      )::text),
      true
    );
    current_stats_updated_at := greatest(current_stats_updated_at, mutation_created_at);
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
    current_settings_updated_at := coalesce(
      nullif(mutation_payload #>> '{snapshot,settingsUpdatedAt}', '')::timestamptz,
      mutation_created_at
    );
    current_profile_updated_at := coalesce(
      nullif(mutation_payload #>> '{snapshot,profileUpdatedAt}', '')::timestamptz,
      mutation_created_at
    );
    current_stats_updated_at := coalesce(
      nullif(mutation_payload #>> '{snapshot,statsUpdatedAt}', '')::timestamptz,
      mutation_created_at
    );
    current_love_counter_updated_at := coalesce(
      nullif(mutation_payload #>> '{snapshot,loveCounterUpdatedAt}', '')::timestamptz,
      mutation_created_at
    );
    current_stats_clocks := jsonb_build_object(
      'progress', '{}'::jsonb,
      'favorite', '{}'::jsonb,
      'viewed', '{}'::jsonb,
      'historyClearedAt', current_stats_updated_at::text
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
      settings_updated_at = current_settings_updated_at,
      profile_updated_at = current_profile_updated_at,
      stats_updated_at = current_stats_updated_at,
      love_counter_updated_at = current_love_counter_updated_at,
      stats_clocks = current_stats_clocks,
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
  select data.settings, data.profile, data.stats, data.love_counter,
    data.settings_updated_at, data.profile_updated_at, data.stats_updated_at, data.love_counter_updated_at,
    data.revision, data.updated_at
  from public.user_app_data data
  where data.user_id = current_user_id;
end;
$$;

revoke all on function public.apply_user_app_mutation(text, text, jsonb, timestamptz) from public;
grant execute on function public.apply_user_app_mutation(text, text, jsonb, timestamptz) to authenticated;
