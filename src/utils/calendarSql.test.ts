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
