import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const calendarSql = readFileSync(
  new URL('../../supabase/calendar.sql', import.meta.url),
  'utf8'
);

test('calendar color RPC counts JSON entries with supported PostgreSQL functions', () => {
  assert.doesNotMatch(calendarSql, /jsonb_object_length/);
  assert.match(
    calendarSql,
    /select count\(\*\) into provided_count\s+from jsonb_each_text\(colors_by_user_id\)/
  );
});

test('calendar invitations are accepted atomically through one RPC', () => {
  assert.match(calendarSql, /create or replace function public\.accept_calendar_invite/);
  assert.match(calendarSql, /select \*\s+into target_invite[\s\S]*for update/);
  assert.match(calendarSql, /insert into public\.calendar_members[\s\S]*update public\.calendar_invites/);
  assert.match(
    calendarSql,
    /grant execute on function public\.accept_calendar_invite\(uuid, text\) to authenticated/
  );
});
