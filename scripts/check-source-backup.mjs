import { createReadStream, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve, basename } from 'node:path';
import { createGunzip } from 'node:zlib';
import { createInterface } from 'node:readline';
import { PGlite } from '@electric-sql/pglite';
import { applicationSchema } from './schema.mjs';

const orderedTables = [
  'auth.users', 'auth.identities', 'auth.mfa_factors', 'storage.objects',
  'public.user_app_data', 'public.calendar_spaces', 'public.calendar_members',
  'public.calendar_invites', 'public.calendar_events', 'public.user_app_mutations',
];

async function copySections(file) {
  const source = createReadStream(file);
  const archive = createGunzip();
  source.on('error', error => archive.destroy(error));
  const stream = createInterface({ input: source.pipe(archive), crlfDelay: Infinity });
  const tables = new Map();
  let current;
  try {
    for await (const line of stream) {
      if (current) {
        if (line === '\\.') current = undefined;
        else current.rows.push(line);
        continue;
      }
      const match = /^COPY ([a-z_]+\.[a-z_]+) \(([a-z_, ]+)\) FROM stdin;$/.exec(line);
      if (!match || !orderedTables.includes(match[1])) continue;
      if (tables.has(match[1])) throw new Error('Duplicate COPY section.');
      current = { columns: match[2].split(', '), rows: [] };
      tables.set(match[1], current);
    }
    if (current) throw new Error('Incomplete COPY section.');
  } finally {
    stream.close();
    source.destroy();
  }
  return tables;
}

async function copyInto(db, name, section) {
  if (!section?.rows.length) return;
  await db.query(`copy ${name} (${section.columns.join(', ')}) from '/dev/blob'`, [], {
    blob: new Blob([section.rows.join('\n') + '\n']),
  });
}

async function main(file, prepareDirectory) {
  if (!file) throw new Error('Pass the source .backup.gz file.');
  const sections = await copySections(file);
  for (const table of orderedTables) if (!sections.has(table)) throw new Error(`Backup is missing ${table}.`);
  const db = new PGlite();
  let step = 'schema';
  try {
    await db.exec(applicationSchema());
    step = 'accounts';
    const users = sections.get('auth.users');
    const identities = sections.get('auth.identities');
    // Parse PostgreSQL's COPY encoding inside PostgreSQL. Never execute SQL from the source archive.
    await db.exec(`create temp table source_users (${users.columns.map(c => `${c} text`).join(', ')});
      create temp table source_identities (${identities.columns.map(c => `${c} text`).join(', ')});`);
    await copyInto(db, 'source_users', users);
    await copyInto(db, 'source_identities', identities);
    const summary = (await db.query(`select count(*)::int as accounts,
      count(*) filter (where email_confirmed_at is not null)::int as verified,
      count(*) filter (where encrypted_password ~ '^\\$2[aby]\\$')::int as bcrypt,
      count(*) filter (where coalesce(encrypted_password, '') = '')::int as missing_password,
      count(*) filter (where deleted_at is not null)::int as deleted,
      count(*) filter (where banned_until::timestamptz > now())::int as banned,
      count(*) filter (where email is null)::int as missing_email,
      count(email)::int - count(distinct lower(email))::int as duplicate_email
      from source_users`)).rows[0];
    const providers = (await db.query('select provider, count(*)::int as count from source_identities group by provider')).rows;
    console.log('Account totals:', JSON.stringify(summary));
    console.log('Auth providers:', JSON.stringify(providers));
    await db.exec(`insert into app_private.users (id, firebase_uid) select id::uuid, id from source_users;
      alter table public.calendar_members disable trigger user;
      alter table public.calendar_invites disable trigger user;`);
    for (const name of orderedTables.filter(table => table.startsWith('public.'))) {
      step = name;
      const section = sections.get(name);
      await copyInto(db, name, section);
      const [{ count }] = (await db.query(`select count(*)::int as count from ${name}`)).rows;
      if (count !== section.rows.length) throw new Error('Row count mismatch.');
      console.log(`${name}: ${count} rows restored`);
    }
    step = 'constraints';
    await db.exec(`alter table public.calendar_members enable trigger user;
      alter table public.calendar_invites enable trigger user;`);
    console.log(`Storage objects: ${sections.get('storage.objects').rows.length}`);
    console.log(`MFA factors: ${sections.get('auth.mfa_factors').rows.length}`);
    console.log('In-memory restore completed with foreign keys enabled.');
    if (prepareDirectory) {
      step = 'transfer staging files';
      const destination = resolve(prepareDirectory);
      if (basename(destination) !== '.migration') throw new Error('Use the ignored .migration directory.');
      if (summary.accounts !== summary.bcrypt || summary.accounts !== summary.verified || summary.duplicate_email ||
          summary.deleted || summary.banned || summary.missing_email || providers.some(row => row.provider !== 'email') ||
          sections.get('auth.mfa_factors').rows.length || sections.get('storage.objects').rows.length) {
        throw new Error('Review source accounts and storage before preparing a transfer.');
      }
      const auth = (await db.query(`select id, email, encrypted_password,
        (raw_user_meta_data::jsonb ->> 'full_name') as display_name from source_users order by id`)).rows;
      const accounts = auth.map(row => ({ localId: row.id, email: row.email, emailVerified: true,
        passwordHash: Buffer.from(row.encrypted_password, 'utf8').toString('base64'), ...(row.display_name ? { displayName: row.display_name } : {}) }));
      const tables = orderedTables.filter(table => table.startsWith('public.'));
      const output = ['\\set ON_ERROR_STOP on', 'BEGIN;',
        'ALTER TABLE public.calendar_members DISABLE TRIGGER USER;',
        'ALTER TABLE public.calendar_invites DISABLE TRIGGER USER;',
        'COPY app_private.users (id,firebase_uid) FROM stdin;', ...auth.map(row => `${row.id}\t${row.id}`), '\\.',
        ...tables.flatMap(table => {
          const section = sections.get(table);
          return [`COPY ${table} (${section.columns.join(', ')}) FROM stdin;`, ...section.rows, '\\.'];
        }),
        'ALTER TABLE public.calendar_members ENABLE TRIGGER USER;',
        'ALTER TABLE public.calendar_invites ENABLE TRIGGER USER;',
        'COMMIT;', ''].join('\n');
      mkdirSync(destination, { recursive: true, mode: 0o700 });
      writeFileSync(join(destination, 'firebase-users.json'), JSON.stringify({ users: accounts }), { mode: 0o600, flag: 'wx' });
      writeFileSync(join(destination, 'neon-data.sql'), output, { mode: 0o600, flag: 'wx' });
      console.log('Private transfer files prepared for the confirmed production destinations.');
    }
  } catch (error) {
    // SQL errors can contain raw row contents. Report only the location and machine code.
    console.error(`Restore check failed at ${step} (${error.code || 'validation'}).`);
    process.exitCode = 1;
  } finally {
    await db.close();
  }
}

await main(process.argv[2], process.argv[3]);
