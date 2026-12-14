import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite';
import { types as neonTypes } from '@neondatabase/serverless';
import type { CalendarEvent } from '../src/types';
import { calendarEventOccursOn } from '../src/utils/calendarFeatures';
import { applicationSchema } from './schema.mjs';
import { operation, type Payload } from '../worker/operations';

// Exercise the DATE parser used by the Worker so a raw DATE cannot pass as a date key.
const db = new PGlite({ parsers: { 1082: neonTypes.getTypeParser(1082) } });
const users = [
  { uid: 'owner', email: 'owner@example.test' },
  { uid: 'partner', email: 'partner@example.test' },
  { uid: 'outsider', email: 'outsider@example.test' },
];

async function act(user: number, name: string, input: Payload = {}, timeZone?: string) {
  const { uid, email } = users[user];
  const statement = operation(name, input);
  assert.ok(statement);
  return db.transaction(async tx => {
    await tx.exec('set local role hoideyeu_api');
    await tx.query('select app_private.set_identity($1, $2)', [uid, email]);
    if (timeZone) await tx.query("select set_config('TimeZone', $1, true)", [timeZone]);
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
  const event = { title: 'Trip', note: '', date: '2026-12-10', end_date: '2026-12-10', start_time: '09:00',
    end_time: '10:00', all_day: false, kind: 'busy', color: '#f43f5e', is_important: true,
    recurrence: 'custom', recurrence_until: '2026-12-31', recurrence_weekdays: [1, 4] };
  const [created] = await act(0, 'calendar.event.add', { spaceId, event });
  assert.equal(created.owner_user_id, owner.id);
  assert.equal(created.space_id, spaceId);
  assert.equal(created.date, event.date);
  assert.equal(created.end_date, event.end_date);
  assert.equal(created.recurrence_until, event.recurrence_until);
  assert.equal(created.start_time, '09:00:00');
  assert.equal(created.end_time, '10:00:00');
  assert.ok(created.created_at instanceof Date);
  assert.ok(created.updated_at instanceof Date);
  assert.equal(created.deleted_at, null);
  assert.deepEqual(created.recurrence_weekdays, [1, 4]);
  const range = { spaceId, startDate: '2026-12-01', endDate: '2026-12-31' };
  assert.deepEqual(await act(1, 'calendar.events', range), [created]);
  assert.equal((await act(2, 'calendar.events', range)).length, 0);
  assert.equal((await act(1, 'calendar.event.edit', { eventId: created.id, event })).length, 0);
  const [edited] = await act(0, 'calendar.event.edit', { eventId: created.id, event: { ...event, title: 'Trip updated' } });
  assert.deepEqual(edited, { ...created, title: 'Trip updated', updated_at: edited.updated_at });
  assert.ok(edited.updated_at instanceof Date);

  const occursOn = (row: Record<string, any>, date: string) => calendarEventOccursOn({
    date: row.date, endDate: row.end_date, recurrence: row.recurrence,
    recurrenceUntil: row.recurrence_until, recurrenceWeekdays: row.recurrence_weekdays,
    deletedAt: row.deleted_at,
  } as CalendarEvent, date);
  assert.equal(occursOn(edited, '2026-12-31'), true);
  assert.equal(occursOn(edited, '2027-01-04'), false);

  const [singleDay] = await act(0, 'calendar.event.add', { spaceId, event: {
    ...event, title: 'One day', recurrence: 'none', recurrence_until: null, recurrence_weekdays: [],
  } });
  assert.equal(singleDay.recurrence_until, null);
  assert.equal(occursOn(singleDay, event.date), true);
  const [multiDay] = await act(0, 'calendar.event.edit', { eventId: singleDay.id, event: {
    ...event, title: 'Several days', end_date: '2026-12-12', recurrence: 'none', recurrence_until: null, recurrence_weekdays: [],
  } });
  assert.equal(multiDay.id, singleDay.id);
  assert.deepEqual([multiDay.date, multiDay.end_date, multiDay.recurrence_until], ['2026-12-10', '2026-12-12', null]);
  for (const date of [multiDay.date, multiDay.end_date]) {
    const rows = await act(1, 'calendar.events', { spaceId, startDate: date, endDate: date });
    assert.deepEqual(rows.filter(row => row.id === multiDay.id), [multiDay]);
    assert.equal(occursOn(multiDay, date), true);
  }
  assert.equal(occursOn(multiDay, '2026-12-13'), false);
  await assert.rejects(() => act(1, 'calendar.events.delete', { eventIds: [created.id] }));
  const [removed] = await act(0, 'calendar.events.delete', { eventIds: [created.id, multiDay.id] });
  assert.equal(removed.count, 2);
  assert.deepEqual(removed.space_ids, [spaceId]);
  assert.equal((await act(1, 'calendar.events', range)).length, 0);

  // Apia skipped this civil date, but PostgreSQL DATE still stores it as supplied.
  const apia = 'Pacific/Apia';
  const skippedDay = '2011-12-30';
  const historicalEvent = {
    ...event, title: 'Historical event', date: skippedDay, end_date: skippedDay,
    recurrence: 'daily', recurrence_until: skippedDay, recurrence_weekdays: [],
  };
  const historicalRange = { spaceId, startDate: skippedDay, endDate: skippedDay };
  const [historicalCreated] = await act(0, 'calendar.event.add', { spaceId, event: historicalEvent }, apia);
  const [historicalEdited] = await act(0, 'calendar.event.edit', {
    eventId: historicalCreated.id, event: { ...historicalEvent, title: 'Historical event updated' },
  }, apia);
  const historicalRows = await act(1, 'calendar.events', historicalRange, apia);
  assert.deepEqual(historicalRows, [historicalEdited]);
  const expectedDates = [skippedDay, skippedDay, skippedDay];
  assert.deepEqual(
    [historicalCreated, historicalEdited, historicalRows[0]].map(row => [row.date, row.end_date, row.recurrence_until]),
    [expectedDates, expectedDates, expectedDates],
    'Create, edit and read must preserve the three stored dates in Pacific/Apia',
  );
  assert.equal(historicalEdited.space_id, spaceId);
  assert.equal(historicalEdited.owner_user_id, owner.id);
  assert.equal(historicalEdited.start_time, '09:00:00');
  assert.equal(historicalEdited.end_time, '10:00:00');
  assert.deepEqual(historicalEdited, {
    ...historicalCreated, title: 'Historical event updated', updated_at: historicalEdited.updated_at,
  });
  assert.equal(occursOn(historicalRows[0], skippedDay), true);
  assert.equal(occursOn(historicalRows[0], '2011-12-31'), false);
  for (const timeZone of ['UTC', 'Asia/Ho_Chi_Minh']) {
    assert.deepEqual(await act(1, 'calendar.events', historicalRange, timeZone), historicalRows);
  }
  console.log('Calendar dates preserved on create, edit and read across Pacific/Apia, UTC and Asia/Ho_Chi_Minh.');

  const stamp = '2026-12-02T04:00:00.000Z';
  const mutation = { id: 'same-id', type: 'replace_settings', payload: { settings: { language: 'vi' }, settingsUpdatedAt: stamp }, createdAt: stamp };
  assert.equal((await act(0, 'snapshot.mutate', mutation))[0].revision, 1);
  assert.equal((await act(0, 'snapshot.mutate', mutation))[0].revision, 1);
  assert.equal((await act(1, 'snapshot.read')).length, 0);
  assert.equal((await act(0, 'snapshot.read'))[0].settings.language, 'vi');

  const membersBefore = await act(0, 'calendar.members', { spaceId });
  assert.deepEqual(await act(1, 'calendar.profile', { displayName: 'Unconfirmed name' }), []);
  assert.deepEqual(await act(0, 'calendar.members', { spaceId }), membersBefore);
  const profileMutation = { id: 'partner-profile', type: 'replace_profile', createdAt: stamp,
    payload: { profile: { name: 'Partner edited' }, profileUpdatedAt: stamp } };
  const [savedProfile] = await act(1, 'snapshot.mutate', profileMutation);
  await act(1, 'calendar.profile', { displayName: 'Old name from another window' });
  assert.deepEqual(await act(0, 'calendar.members', { spaceId }), membersBefore.map(member =>
    member.user_id === partner.id ? { ...member, display_name: 'Partner edited' } : member));
  assert.deepEqual(await act(1, 'snapshot.read'), [savedProfile]);
  console.log('PostgreSQL integration: calendar date keys on read/create/edit, recurrence bounds, linked IDs, permissions, soft deletion, and snapshot deduplication passed.');
} finally {
  await db.close();
}
