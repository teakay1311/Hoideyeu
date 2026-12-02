import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

function read(file) {
  return readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
}

function portLegacySql(sql) {
  // Keep the existing, tested business rules. Only substitute provider-specific identity and role names.
  const converted = sql
    .replaceAll('auth.users', 'app_private.users')
    .replaceAll('auth.uid()', 'app_private.user_id()')
    .replaceAll("auth.jwt() ->> 'email'", 'app_private.email()')
    .replaceAll(/\bto authenticated\b/g, 'to hoideyeu_api');
  if (/auth\.|\bto authenticated\b|supabase_realtime/.test(converted)) {
    throw new Error('Unported identity or realtime dependency in schema');
  }
  return converted;
}

export function applicationSchema() {
  const calendar = read('supabase/calendar.sql');
  const end = calendar.lastIndexOf('\ndo $$');
  if (end < 0 || !calendar.slice(end).includes('supabase_realtime')) {
    throw new Error('Review the calendar publication before porting its schema');
  }
  return [
    `do $$ begin
      if not exists (select from pg_roles where rolname = 'hoideyeu_api') then
        create role hoideyeu_api nologin noinherit;
      end if;
    end $$;`,
    read('db/identity.sql'),
    portLegacySql(read('supabase/cloud-sync.sql')),
    portLegacySql(calendar.slice(0, end).replace('create extension if not exists pgcrypto;', '')),
    `grant select, insert on public.user_app_data to hoideyeu_api;
     grant select on public.calendar_spaces to hoideyeu_api;
     grant select, update on public.calendar_members to hoideyeu_api;
     grant select, insert on public.calendar_invites to hoideyeu_api;
     grant select, insert, update on public.calendar_events to hoideyeu_api;`,
  ].join('\n\n');
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  process.stdout.write(applicationSchema());
}
