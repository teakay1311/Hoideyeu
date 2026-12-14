export type Payload = Record<string, unknown>;
export type Statement = { text: string; values: unknown[]; one?: boolean; scalar?: boolean; notify?: boolean; lockProfile?: boolean };

const snapshotColumns = `settings, profile, stats, love_counter, settings_updated_at,
  profile_updated_at, stats_updated_at, love_counter_updated_at, revision, updated_at`;
const eventFields = `title text, note text, date date, end_date date, start_time time, end_time time,
  all_day boolean, kind text, color text, is_important boolean, recurrence text, recurrence_until date,
  recurrence_weekdays smallint[]`;
// Format calendar dates without the session time zone or the driver's DATE parser.
const eventColumns = `e.id, e.space_id, e.owner_user_id, e.title, e.note,
  to_char(e.date::timestamp without time zone, 'YYYY-MM-DD') as date,
  to_char(e.end_date::timestamp without time zone, 'YYYY-MM-DD') as end_date,
  e.start_time, e.end_time, e.all_day, e.kind, e.color, e.is_important, e.recurrence,
  to_char(e.recurrence_until::timestamp without time zone, 'YYYY-MM-DD') as recurrence_until,
  e.recurrence_weekdays, e.recurrence_group_id,
  e.created_at, e.updated_at, e.deleted_at`;
const json = (x: unknown) => JSON.stringify(x ?? null);

export function operation(name: string, p: Payload, defaultProfileName = 'Người Thương'): Statement | undefined {
  switch (name) {
    case 'account':
      return { text: 'select app_private.user_id() as id, app_private.email() as email', values: [], one: true };
    case 'snapshot.read':
      return { text: `select ${snapshotColumns} from user_app_data where user_id = app_private.user_id()`, values: [], one: true };
    case 'snapshot.initialize':
      return { text: `insert into user_app_data (user_id, settings, profile, stats, love_counter,
        settings_updated_at, profile_updated_at, stats_updated_at, love_counter_updated_at, updated_at)
        values (app_private.user_id(), $1, $2, $3, $4, $5, $6, $7, $8, $9) on conflict do nothing`,
        values: [json(p.settings), json(p.profile), json(p.stats), json(p.love_counter),
          p.settings_updated_at, p.profile_updated_at, p.stats_updated_at, p.love_counter_updated_at, p.updated_at], lockProfile: true };
    case 'snapshot.mutate':
      return { text: 'select * from apply_user_app_mutation($1, $2, $3, $4)',
        values: [p.id, p.type, json(p.payload), p.createdAt], one: true };
    case 'calendar.spaces':
      return { text: `select s.*, own.role, array(select coalesce(nullif(m.display_name, ''), nullif(m.email, ''), 'Người thương')
        from calendar_members m where m.space_id = s.id order by m.joined_at, m.id) as member_names
        from calendar_members own join calendar_spaces s on s.id = own.space_id
        where own.user_id = app_private.user_id() order by own.joined_at, s.id`, values: [] };
    case 'calendar.members':
      return { text: 'select * from calendar_members where space_id = $1 order by joined_at, id', values: [p.spaceId] };
    case 'calendar.invites':
      return { text: `select * from calendar_invites where space_id = $1 and status = 'pending'
        and expires_at >= now() order by created_at desc`, values: [p.spaceId] };
    case 'calendar.pending':
      return { text: `select * from calendar_invites where lower(email) = app_private.email() and status = 'pending'
        and expires_at >= now() order by created_at desc`, values: [] };
    case 'calendar.create':
      return { text: 'select create_calendar_space($1) as space_id', values: [p.displayName], scalar: true, notify: true };
    case 'calendar.invite':
      return { text: `insert into calendar_invites (space_id, email, invited_by, token)
        select $1, lower(trim($2)), app_private.user_id(), gen_random_uuid()::text
        where $2 <> '' and lower(trim($2)) <> app_private.email() returning *`, values: [p.spaceId, p.email], one: true, notify: true };
    case 'calendar.accept':
      return { text: 'select accept_calendar_invite($1, $2) as space_id', values: [p.inviteId, p.displayName], scalar: true, notify: true };
    case 'calendar.profile':
      return { text: `update calendar_members as member
        set email = app_private.email(), display_name = case
          when jsonb_typeof(data.profile -> 'name') = 'string' and btrim(data.profile ->> 'name') <> ''
            then data.profile ->> 'name'
          else $1
        end
        from user_app_data as data
        where data.user_id = app_private.user_id() and member.user_id = data.user_id
        returning member.space_id`, values: [defaultProfileName], notify: true, lockProfile: true };
    case 'calendar.colors':
      return { text: 'select update_calendar_member_colors($1::uuid, $2::jsonb), $1::uuid as space_id', values: [p.spaceId, json(p.colors)], notify: true };
    case 'calendar.events':
      return { text: `select ${eventColumns} from calendar_events e where e.space_id = $1 and e.deleted_at is null and e.date <= $3
        and (e.end_date >= $2 or e.recurrence <> 'none') order by e.date, e.start_time, e.id`, values: [p.spaceId, p.startDate, p.endDate] };
    case 'calendar.event.add':
      return { text: `insert into calendar_events as e (space_id, owner_user_id, title, note, date, end_date, start_time,
        end_time, all_day, kind, color, is_important, recurrence, recurrence_until, recurrence_weekdays, recurrence_group_id)
        select $1, app_private.user_id(), input.*, case when input.recurrence <> 'none' then gen_random_uuid()::text end
        from jsonb_to_record($2) as input(${eventFields}) returning ${eventColumns}`, values: [p.spaceId, json(p.event)], one: true, notify: true };
    case 'calendar.event.edit':
      return { text: `update calendar_events e set title=input.title, note=input.note, date=input.date, end_date=input.end_date,
        start_time=input.start_time, end_time=input.end_time, all_day=input.all_day, kind=input.kind, color=input.color,
        is_important=input.is_important, recurrence=input.recurrence, recurrence_until=input.recurrence_until,
        recurrence_weekdays=input.recurrence_weekdays, updated_at=now() from jsonb_to_record($2) as input(${eventFields})
        where e.id=$1 and e.owner_user_id=app_private.user_id() and e.deleted_at is null returning ${eventColumns}`,
        values: [p.eventId, json(p.event)], one: true, notify: true };
    case 'calendar.event.delete':
      return { text: `update calendar_events set deleted_at=now(), updated_at=now()
        where id=$1 and owner_user_id=app_private.user_id() and deleted_at is null returning space_id`, values: [p.eventId], notify: true };
    case 'calendar.events.delete':
      return { text: `with spaces as materialized (select distinct space_id from calendar_events
        where id=any($1::uuid[]) and owner_user_id=app_private.user_id()),
        removed as materialized (select soft_delete_calendar_events($1::uuid[]) as count)
        select count, coalesce((select array_agg(space_id) from spaces), '{}'::uuid[]) as space_ids from removed`,
        values: [p.eventIds], scalar: true, notify: true };
    case 'calendar.watch':
      return { text: 'select is_calendar_member($1) as allowed', values: [p.spaceId], scalar: true };
  }
}
