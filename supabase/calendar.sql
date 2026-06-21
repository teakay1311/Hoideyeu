create extension if not exists pgcrypto;

create table if not exists public.calendar_spaces (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Lịch của chúng mình',
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.calendar_members (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.calendar_spaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  email text,
  display_name text,
  color text not null default '#f43f5e',
  role text not null default 'member' check (role in ('owner', 'member')),
  joined_at timestamptz not null default now(),
  unique (space_id, user_id)
);

create table if not exists public.calendar_invites (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.calendar_spaces(id) on delete cascade,
  email text not null,
  invited_by uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'revoked')),
  token text not null unique,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '14 days')
);

create table if not exists public.calendar_events (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.calendar_spaces(id) on delete cascade,
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  note text not null default '',
  date date not null,
  end_date date not null,
  start_time time,
  end_time time,
  all_day boolean not null default false,
  kind text not null default 'busy' check (kind in ('busy', 'free', 'note')),
  color text not null default '#f43f5e',
  is_important boolean not null default false,
  recurrence text not null default 'none' check (recurrence in ('none', 'daily', 'weekly', 'custom')),
  recurrence_until date,
  recurrence_weekdays smallint[] not null default '{}',
  recurrence_group_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  constraint calendar_events_recurrence_weekdays_valid check (
    recurrence_weekdays <@ array[1,2,3,4,5,6,7]::smallint[]
  ),
  constraint calendar_events_custom_weekdays_required check (
    recurrence <> 'custom' or cardinality(recurrence_weekdays) > 0
  )
);

alter table public.calendar_events
  add column if not exists recurrence_weekdays smallint[] not null default '{}';

alter table public.calendar_events
  add column if not exists end_date date;

update public.calendar_events
set end_date = date
where end_date is null;

alter table public.calendar_events
  alter column end_date set not null;

alter table public.calendar_events
  drop constraint if exists calendar_events_date_range_valid;

alter table public.calendar_events
  add constraint calendar_events_date_range_valid
  check (end_date >= date and end_date <= date + 366);

alter table public.calendar_events
  drop constraint if exists calendar_events_recurring_single_day;

alter table public.calendar_events
  add constraint calendar_events_recurring_single_day
  check (recurrence = 'none' or end_date = date);

alter table public.calendar_events
  drop constraint if exists calendar_events_recurrence_check;

alter table public.calendar_events
  add constraint calendar_events_recurrence_check
  check (recurrence in ('none', 'daily', 'weekly', 'custom'));

alter table public.calendar_events
  drop constraint if exists calendar_events_recurrence_weekdays_valid;

alter table public.calendar_events
  add constraint calendar_events_recurrence_weekdays_valid
  check (recurrence_weekdays <@ array[1,2,3,4,5,6,7]::smallint[]);

alter table public.calendar_events
  drop constraint if exists calendar_events_custom_weekdays_required;

alter table public.calendar_events
  add constraint calendar_events_custom_weekdays_required
  check (recurrence <> 'custom' or cardinality(recurrence_weekdays) > 0);

create index if not exists calendar_members_user_id_idx on public.calendar_members(user_id);
create index if not exists calendar_members_space_id_idx on public.calendar_members(space_id);
create index if not exists calendar_invites_email_status_idx on public.calendar_invites(lower(email), status);
create index if not exists calendar_events_space_date_idx on public.calendar_events(space_id, date);
create index if not exists calendar_events_space_date_range_idx on public.calendar_events(space_id, date, end_date);
create index if not exists calendar_events_owner_idx on public.calendar_events(owner_user_id);

alter table public.calendar_spaces enable row level security;
alter table public.calendar_members enable row level security;
alter table public.calendar_invites enable row level security;
alter table public.calendar_events enable row level security;

create or replace function public.is_calendar_member(target_space_id uuid)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.calendar_members cm
    where cm.space_id = target_space_id
      and cm.user_id = auth.uid()
  );
$$;

create or replace function public.is_calendar_owner(target_space_id uuid)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.calendar_members cm
    where cm.space_id = target_space_id
      and cm.user_id = auth.uid()
      and cm.role = 'owner'
  );
$$;

drop policy if exists "Members can read their spaces" on public.calendar_spaces;
create policy "Members can read their spaces"
on public.calendar_spaces
for select
to authenticated
using (created_by = auth.uid() or public.is_calendar_member(id));

drop policy if exists "Users can create calendar spaces" on public.calendar_spaces;
create policy "Users can create calendar spaces"
on public.calendar_spaces
for insert
to authenticated
with check (created_by = auth.uid());

drop policy if exists "Owners can update calendar spaces" on public.calendar_spaces;
create policy "Owners can update calendar spaces"
on public.calendar_spaces
for update
to authenticated
using (public.is_calendar_owner(id))
with check (public.is_calendar_owner(id));

drop policy if exists "Members can read members" on public.calendar_members;
create policy "Members can read members"
on public.calendar_members
for select
to authenticated
using (
  user_id = auth.uid()
  or public.is_calendar_member(space_id)
  or exists (
    select 1 from public.calendar_invites ci
    where ci.space_id = calendar_members.space_id
      and lower(ci.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
      and ci.status = 'pending'
      and ci.expires_at >= now()
  )
);

drop policy if exists "Users can join invited spaces" on public.calendar_members;
create policy "Users can join invited spaces"
on public.calendar_members
for insert
to authenticated
with check (
  user_id = auth.uid()
  and (
    (
      role = 'owner'
      and exists (
        select 1 from public.calendar_spaces cs
        where cs.id = space_id and cs.created_by = auth.uid()
      )
    )
    or (
      role = 'member'
      and exists (
        select 1 from public.calendar_invites ci
        where ci.space_id = calendar_members.space_id
          and lower(ci.email) = lower(coalesce(calendar_members.email, ''))
          and lower(ci.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
          and ci.status = 'pending'
          and ci.expires_at >= now()
      )
    )
  )
);

drop policy if exists "Users can update own member profile" on public.calendar_members;
create policy "Users can update own member profile"
on public.calendar_members
for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

drop policy if exists "Members can read invites" on public.calendar_invites;
create policy "Members can read invites"
on public.calendar_invites
for select
to authenticated
using (
  lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  or public.is_calendar_member(space_id)
);

drop policy if exists "Members can create invites" on public.calendar_invites;
create policy "Members can create invites"
on public.calendar_invites
for insert
to authenticated
with check (
  invited_by = auth.uid()
  and public.is_calendar_member(space_id)
  and status = 'pending'
  and expires_at > now()
);

drop policy if exists "Invitees and members can update invites" on public.calendar_invites;
create policy "Invitees and members can update invites"
on public.calendar_invites
for update
to authenticated
using (
  lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  or public.is_calendar_member(space_id)
)
with check (
  (
    lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    and status in ('accepted', 'declined')
  )
  or (
    public.is_calendar_member(space_id)
    and status = 'revoked'
  )
);

drop policy if exists "Members can read calendar events" on public.calendar_events;
create policy "Members can read calendar events"
on public.calendar_events
for select
to authenticated
using (
  public.is_calendar_member(space_id)
);

drop policy if exists "Members can create own calendar events" on public.calendar_events;
create policy "Members can create own calendar events"
on public.calendar_events
for insert
to authenticated
with check (
  owner_user_id = auth.uid()
  and public.is_calendar_member(space_id)
);

drop policy if exists "Users can update own calendar events" on public.calendar_events;
create policy "Users can update own calendar events"
on public.calendar_events
for update
to authenticated
using (owner_user_id = auth.uid())
with check (
  owner_user_id = auth.uid()
  and public.is_calendar_member(space_id)
);

drop policy if exists "Users can delete own calendar events" on public.calendar_events;
create policy "Users can delete own calendar events"
on public.calendar_events
for delete
to authenticated
using (owner_user_id = auth.uid());

create or replace function public.soft_delete_calendar_events(event_ids uuid[])
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_count integer;
  owned_count integer;
  updated_count integer;
  deleted_at_value timestamptz := now();
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;

  select count(distinct event_id)
  into requested_count
  from unnest(coalesce(event_ids, '{}'::uuid[])) as selected(event_id)
  where event_id is not null;

  if requested_count = 0 then
    raise exception 'Choose at least one schedule to delete';
  end if;
  if requested_count > 100 then
    raise exception 'At most 100 schedules can be deleted at once';
  end if;

  perform 1
  from public.calendar_events ce
  where ce.id in (
    select distinct event_id
    from unnest(event_ids) as selected(event_id)
    where event_id is not null
  )
    and ce.owner_user_id = auth.uid()
  for update;

  select count(*)
  into owned_count
  from public.calendar_events ce
  where ce.id in (
    select distinct event_id
    from unnest(event_ids) as selected(event_id)
    where event_id is not null
  )
    and ce.owner_user_id = auth.uid()
    and ce.deleted_at is null;

  if owned_count <> requested_count then
    raise exception 'One or more schedules cannot be deleted';
  end if;

  update public.calendar_events ce
  set deleted_at = deleted_at_value,
      updated_at = deleted_at_value
  where ce.id in (
    select distinct event_id
    from unnest(event_ids) as selected(event_id)
    where event_id is not null
  )
    and ce.owner_user_id = auth.uid()
    and ce.deleted_at is null;
  get diagnostics updated_count = row_count;

  if updated_count <> requested_count then
    raise exception 'Schedule deletion was incomplete';
  end if;

  return updated_count;
end;
$$;

revoke all on function public.soft_delete_calendar_events(uuid[]) from public;
grant execute on function public.soft_delete_calendar_events(uuid[]) to authenticated;

create or replace function public.protect_calendar_member_identity()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.space_id is distinct from old.space_id
    or new.user_id is distinct from old.user_id
    or new.role is distinct from old.role
    or new.joined_at is distinct from old.joined_at
  then
    raise exception 'Calendar member identity fields cannot be changed';
  end if;
  if new.color is distinct from old.color
    and coalesce(current_setting('app.calendar_palette_update', true), '') <> 'allowed'
  then
    raise exception 'Calendar member colors must be updated together';
  end if;
  return new;
end;
$$;

drop trigger if exists protect_calendar_member_identity on public.calendar_members;
create trigger protect_calendar_member_identity
before update on public.calendar_members
for each row execute function public.protect_calendar_member_identity();

create or replace function public.assign_distinct_calendar_member_color()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  next_color text;
begin
  perform pg_advisory_xact_lock(hashtextextended(new.space_id::text, 0));
  new.color := lower(coalesce(new.color, ''));
  if new.color !~ '^#[0-9a-f]{6}$'
    or exists (
      select 1
      from public.calendar_members cm
      where cm.space_id = new.space_id
        and lower(cm.color) = new.color
        and cm.user_id <> new.user_id
    )
  then
    select candidate.color
    into next_color
    from unnest(array[
      '#e11d48', '#0f766e', '#4f46e5', '#b45309', '#7e22ce',
      '#15803d', '#0369a1', '#be185d', '#c2410c', '#4338ca',
      '#f43f5e', '#fb7185', '#f472b6', '#fb923c', '#fbbf24',
      '#84cc16', '#2dd4bf', '#38bdf8', '#a78bfa'
    ]::text[]) with ordinality as candidate(color, position)
    where not exists (
      select 1
      from public.calendar_members cm
      where cm.space_id = new.space_id
        and lower(cm.color) = candidate.color
        and cm.user_id <> new.user_id
    )
    order by candidate.position
    limit 1;

    if next_color is null then
      raise exception 'No distinct calendar member color is available';
    end if;
    new.color := next_color;
  end if;
  return new;
end;
$$;

drop trigger if exists assign_distinct_calendar_member_color on public.calendar_members;
create trigger assign_distinct_calendar_member_color
before insert on public.calendar_members
for each row execute function public.assign_distinct_calendar_member_color();

create or replace function public.create_calendar_space(
  member_display_name text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  target_space_id uuid;
  current_email text;
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text, 0));

  select cm.space_id
  into target_space_id
  from public.calendar_members cm
  where cm.user_id = auth.uid()
  order by cm.joined_at
  limit 1;

  if target_space_id is not null then
    return target_space_id;
  end if;

  select cs.id
  into target_space_id
  from public.calendar_spaces cs
  where cs.created_by = auth.uid()
    and not exists (
      select 1
      from public.calendar_members cm
      where cm.space_id = cs.id
    )
  order by cs.created_at
  limit 1;

  if target_space_id is null then
    insert into public.calendar_spaces (name, created_by)
    values ('Lịch của chúng mình', auth.uid())
    returning id into target_space_id;
  end if;

  current_email := lower(coalesce(auth.jwt() ->> 'email', ''));
  insert into public.calendar_members (
    space_id,
    user_id,
    email,
    display_name,
    color,
    role
  )
  values (
    target_space_id,
    auth.uid(),
    nullif(current_email, ''),
    nullif(trim(member_display_name), ''),
    '',
    'owner'
  );

  return target_space_id;
end;
$$;

revoke all on function public.create_calendar_space(text) from public;
grant execute on function public.create_calendar_space(text) to authenticated;

create or replace function public.update_calendar_member_colors(
  target_space_id uuid,
  colors_by_user_id jsonb
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  member_count integer;
  provided_count integer;
  matched_count integer;
  updated_count integer;
begin
  if auth.uid() is null or not public.is_calendar_member(target_space_id) then
    raise exception 'Calendar membership is required';
  end if;
  if colors_by_user_id is null or jsonb_typeof(colors_by_user_id) <> 'object' then
    raise exception 'Invalid calendar color map';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(target_space_id::text, 0));

  select count(*) into member_count
  from public.calendar_members
  where space_id = target_space_id;

  select count(*) into provided_count
  from jsonb_each_text(colors_by_user_id);

  select count(*) into matched_count
  from jsonb_each_text(colors_by_user_id) colors
  join public.calendar_members cm
    on cm.space_id = target_space_id
   and cm.user_id::text = colors.key;

  if provided_count <> member_count or matched_count <> member_count then
    raise exception 'Calendar colors must include every member exactly once';
  end if;
  if exists (
    select 1 from jsonb_each_text(colors_by_user_id)
    where value !~* '^#[0-9a-f]{6}$'
  ) then
    raise exception 'Invalid calendar member color';
  end if;
  if (
    select count(*) <> count(distinct lower(value))
    from jsonb_each_text(colors_by_user_id)
  ) then
    raise exception 'Calendar member colors must be different';
  end if;

  perform set_config('app.calendar_palette_update', 'allowed', true);
  update public.calendar_members cm
  set color = lower(colors.value)
  from jsonb_each_text(colors_by_user_id) colors
  where cm.space_id = target_space_id
    and cm.user_id::text = colors.key;
  get diagnostics updated_count = row_count;

  if updated_count <> member_count then
    raise exception 'Calendar color update was incomplete';
  end if;
end;
$$;

revoke all on function public.update_calendar_member_colors(uuid, jsonb) from public;
grant execute on function public.update_calendar_member_colors(uuid, jsonb) to authenticated;

create or replace function public.protect_calendar_invite_identity()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.space_id is distinct from old.space_id
    or new.email is distinct from old.email
    or new.invited_by is distinct from old.invited_by
    or new.token is distinct from old.token
    or new.created_at is distinct from old.created_at
    or new.expires_at is distinct from old.expires_at
  then
    raise exception 'Calendar invite identity fields cannot be changed';
  end if;

  if new.status is distinct from old.status then
    if old.status <> 'pending' then
      raise exception 'Only pending calendar invites can change status';
    end if;

    if (
      lower(old.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
      and new.status in ('accepted', 'declined')
    ) then
      return new;
    end if;

    if public.is_calendar_member(old.space_id) and new.status = 'revoked' then
      return new;
    end if;

    raise exception 'Calendar invite status change is not allowed';
  end if;

  return new;
end;
$$;

drop trigger if exists protect_calendar_invite_identity on public.calendar_invites;
create trigger protect_calendar_invite_identity
before update on public.calendar_invites
for each row execute function public.protect_calendar_invite_identity();

create or replace function public.accept_calendar_invite(
  invite_id uuid,
  member_display_name text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  target_invite public.calendar_invites%rowtype;
  current_email text;
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;

  current_email := lower(coalesce(auth.jwt() ->> 'email', ''));
  if current_email = '' then
    raise exception 'A verified account email is required';
  end if;

  select *
  into target_invite
  from public.calendar_invites
  where id = invite_id
  for update;

  if not found then
    raise exception 'Calendar invitation was not found';
  end if;
  if lower(target_invite.email) <> current_email then
    raise exception 'This invitation belongs to another email';
  end if;

  if target_invite.status = 'accepted' and exists (
    select 1
    from public.calendar_members cm
    where cm.space_id = target_invite.space_id
      and cm.user_id = auth.uid()
  ) then
    return target_invite.space_id;
  end if;
  if target_invite.status not in ('pending', 'accepted') then
    raise exception 'This invitation is no longer pending';
  end if;
  if target_invite.status = 'pending' and target_invite.expires_at < now() then
    raise exception 'This invitation has expired';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(target_invite.space_id::text, 0));

  insert into public.calendar_members (
    space_id,
    user_id,
    email,
    display_name,
    color,
    role
  )
  values (
    target_invite.space_id,
    auth.uid(),
    current_email,
    nullif(trim(member_display_name), ''),
    '',
    'member'
  )
  on conflict (space_id, user_id) do update
  set email = excluded.email,
      display_name = coalesce(excluded.display_name, public.calendar_members.display_name);

  if target_invite.status = 'pending' then
    update public.calendar_invites
    set status = 'accepted'
    where id = target_invite.id;
  end if;

  return target_invite.space_id;
end;
$$;

revoke all on function public.accept_calendar_invite(uuid, text) from public;
grant execute on function public.accept_calendar_invite(uuid, text) to authenticated;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'calendar_members'
  ) then
    alter publication supabase_realtime add table public.calendar_members;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'calendar_invites'
  ) then
    alter publication supabase_realtime add table public.calendar_invites;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'calendar_events'
  ) then
    alter publication supabase_realtime add table public.calendar_events;
  end if;
end $$;
