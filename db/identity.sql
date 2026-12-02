create schema if not exists app_private;
revoke all on schema app_private from public;

create table if not exists app_private.users (
  id uuid primary key default gen_random_uuid(),
  firebase_uid text not null unique check (length(firebase_uid) between 1 and 128)
);

create or replace function app_private.user_id() returns uuid
language sql stable set search_path = pg_catalog as $$
  select nullif(current_setting('hoideyeu.user_id', true), '')::uuid
$$;

create or replace function app_private.email() returns text
language sql stable set search_path = pg_catalog as $$
  select nullif(current_setting('hoideyeu.email', true), '')
$$;

create or replace function app_private.set_identity(uid text, verified_email text)
returns uuid language plpgsql security definer set search_path = pg_catalog as $$
declare account_id uuid;
begin
  if uid is null or length(uid) not between 1 and 128 or coalesce(verified_email, '') = '' then
    raise exception 'Invalid account identity' using errcode = '28000';
  end if;
  select id into account_id from app_private.users where firebase_uid = uid;
  if account_id is null then
    insert into app_private.users (firebase_uid) values (uid) on conflict do nothing;
    select id into account_id from app_private.users where firebase_uid = uid;
  end if;
  perform set_config('hoideyeu.user_id', account_id::text, true);
  perform set_config('hoideyeu.email', lower(verified_email), true);
  return account_id;
end;
$$;

revoke all on function app_private.user_id(), app_private.email(), app_private.set_identity(text, text) from public;
grant usage on schema app_private to hoideyeu_api;
grant execute on function app_private.user_id(), app_private.email(), app_private.set_identity(text, text) to hoideyeu_api;
