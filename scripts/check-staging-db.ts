import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite';
import { applicationSchema } from './schema.mjs';
import { operation, type Payload } from '../worker/operations';

const db = new PGlite();
const users = [
  { uid: 'owner', email: 'owner@example.test' },
  { uid: 'partner', email: 'partner@example.test' },
  { uid: 'outsider', email: 'outsider@example.test' },
];

async function act(user: number, name: string, input: Payload = {}) {
  const { uid, email } = users[user];
  const statement = operation(name, input);
  assert.ok(statement);
  return db.transaction(async tx => {
    await tx.exec('set local role hoideyeu_api');
    await tx.query('select app_private.set_identity($1, $2)', [uid, email]);
    return (await tx.query(statement.text, statement.values)).rows as Record<string, any>[];
  });
}

try {
  await db.exec(applicationSchema());
  const [owner] = await act(0, 'account');
  const [partner] = await act(1, 'account');
  assert.notEqual(owner.id, partner.id);
  assert.equal((await act(0, 'account'))[0].id, owner.id);
  assert.equal((await db.query<{ user_id: string | null }>('select app_private.user_id() as user_id')).rows[0].user_id, null);

  const [space] = await act(0, 'calendar.create', { displayName: 'Owner' });
  const spaceId = space.space_id;
  const [invite] = await act(0, 'calendar.invite', { spaceId, email: 'partner@example.test' });
  assert.equal((await act(1, 'calendar.pending')).length, 1);
  assert.equal((await act(2, 'calendar.pending')).length, 0);
  await assert.rejects(() => act(2, 'calendar.accept', { inviteId: invite.id, displayName: 'Outsider' }));
  assert.equal((await act(1, 'calendar.accept', { inviteId: invite.id, displayName: 'Partner' }))[0].space_id, spaceId);
  assert.equal((await act(1, 'calendar.watch', { spaceId }))[0].allowed, true);
  assert.equal((await act(2, 'calendar.watch', { spaceId }))[0].allowed, false);
  assert.equal((await act(1, 'calendar.spaces'))[0].member_names.length, 2);
  await act(1, 'calendar.profile', { displayName: 'Partner edited' });
  assert.equal((await act(0, 'calendar.members', { spaceId }))[1].display_name, 'Partner edited');

  const event = { title: 'Trip', note: '', date: '2026-12-10', end_date: '2026-12-10', start_time: '09:00',
    end_time: '10:00', all_day: false, kind: 'busy', color: '#f43f5e', is_important: true,
    recurrence: 'custom', recurrence_until: '2026-12-31', recurrence_weekdays: [1, 4] };
  const [created] = await act(0, 'calendar.event.add', { spaceId, event });
  assert.equal(created.owner_user_id, owner.id);
  assert.deepEqual(created.recurrence_weekdays, [1, 4]);
  const range = { spaceId, startDate: '2026-12-01', endDate: '2026-12-31' };
  assert.equal((await act(1, 'calendar.events', range)).length, 1);
  assert.equal((await act(2, 'calendar.events', range)).length, 0);
  assert.equal((await act(1, 'calendar.event.edit', { eventId: created.id, event })).length, 0);
  assert.equal((await act(0, 'calendar.event.edit', { eventId: created.id, event: { ...event, title: 'Trip updated' } }))[0].title, 'Trip updated');
  await assert.rejects(() => act(1, 'calendar.events.delete', { eventIds: [created.id] }));
  const [removed] = await act(0, 'calendar.events.delete', { eventIds: [created.id] });
  assert.equal(removed.count, 1);
  assert.deepEqual(removed.space_ids, [spaceId]);
  assert.equal((await act(1, 'calendar.events', range)).length, 0);

  const stamp = '2026-12-02T04:00:00.000Z';
  const mutation = { id: 'same-id', type: 'replace_settings', payload: { settings: { language: 'vi' }, settingsUpdatedAt: stamp }, createdAt: stamp };
  assert.equal((await act(0, 'snapshot.mutate', mutation))[0].revision, 1);
  assert.equal((await act(0, 'snapshot.mutate', mutation))[0].revision, 1);
  assert.equal((await act(1, 'snapshot.read')).length, 0);
  assert.equal((await act(0, 'snapshot.read'))[0].settings.language, 'vi');
  console.log('PostgreSQL integration: stable user IDs, transaction isolation, invitation rules, calendar access, recurrence, soft deletion, and mutation deduplication passed.');
} finally {
  await db.close();
}
