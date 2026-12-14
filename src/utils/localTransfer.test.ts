import assert from 'node:assert/strict';
import test from 'node:test';
import { readLocalTransfer } from './localTransfer';
import { isDailyReminderTime } from './reminderTime';

const account = 'auth:9f825497-3ba5-4a65-986b-d765d4a17a67';
const stamp = '2026-01-01T00:00:00.000Z';

function importFile(settings: object, mutations: object[] = []) {
  const snapshot = {
    settings: { language: 'vi', ...settings },
    profile: { name: 'QA Account' },
    stats: { favoriteIds: ['my_001'] },
    loveCounter: { startDate: '2024-02-29' },
    updatedAt: stamp,
    settingsUpdatedAt: stamp,
    profileUpdatedAt: stamp,
    statsUpdatedAt: stamp,
    loveCounterUpdatedAt: stamp,
  };
  return readLocalTransfer(new File([JSON.stringify({ version: 1, id: account, snapshot, mutations })], 'backup.json'), account);
}

test('rejects invalid reminder hours in the snapshot and in queued settings writes', async () => {
  for (const time of [null, 20, '25:00', '20:60']) {
    const settings = { dailyReminderTime: time };
    const entry = { id: 'same-id', createdAt: stamp };
    await assert.rejects(importFile(settings), /không hợp lệ/);
    await assert.rejects(importFile({}, [{ ...entry, type: 'replace_settings', payload: { settings } }]), /không hợp lệ/);
    await assert.rejects(importFile({}, [{ ...entry, type: 'reset_all', payload: { snapshot: { settings } } }]), /không hợp lệ/);
  }
});

test('accepts legacy missing hours, a cleared input, and both valid day boundaries', async () => {
  for (const time of [undefined, '', '00:00', '23:59']) {
    const result = await importFile({ dailyReminderTime: time });
    assert.equal(result.snapshot.settings.dailyReminderTime, time);
    assert.deepEqual(result.snapshot.stats.favoriteIds, ['my_001']);
    assert.equal(result.snapshot.loveCounter.startDate, '2024-02-29');
    assert.equal(isDailyReminderTime(time), Boolean(time));
  }
});
