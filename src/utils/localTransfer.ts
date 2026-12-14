import { loadCloudMutationQueue, type CloudMutation } from './cloudMutations';
import { getOrCreateGuestUserId, hasUserScopedData, loadUserDataSnapshot, migrateLegacyDataToGuestIfNeeded, type UserDataSnapshot } from './storage';
import { isDailyReminderTime } from './reminderTime';

const profileId = /^(guest:[a-z0-9]{1,30}|auth:[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12})$/i;
const mutationTypes = new Set(['replace_settings', 'replace_profile', 'replace_stats', 'replace_love_counter',
  'stats_event', 'reset_question_progress', 'delete_history_events', 'clear_history', 'reset_all']);

export function listLocalProfiles() {
  migrateLegacyDataToGuestIfNeeded(getOrCreateGuestUserId());
  const ids = new Set<string>();
  for (let i = 0; i < localStorage.length; i++) {
    const id = localStorage.key(i)?.match(/^hoideyeu:(?:cloud_mutations:)?((?:guest|auth):[a-z0-9-]+)(?::|$)/i)?.[1];
    if (id && profileId.test(id) && (hasUserScopedData(id) || loadCloudMutationQueue(id).length)) ids.add(id);
  }
  return Array.from(ids, id => ({ id, name: loadUserDataSnapshot(id).profile.name }));
}

export function exportLocalProfile(id: string) {
  if (!profileId.test(id)) throw new Error('Không tìm thấy hồ sơ.');
  const snapshot = loadUserDataSnapshot(id);
  const mutations = loadCloudMutationQueue(id);
  const file = new Blob([JSON.stringify({ version: 1, id, snapshot, mutations })], { type: 'application/json' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'hoi-de-yeu-du-lieu.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const object = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === 'object' && !Array.isArray(value);
const timestamp = (value: unknown) => typeof value === 'string' && Number.isFinite(Date.parse(value)) && Date.parse(value) <= Date.now() + 86_400_000;

function hasValidReminderTime(settings: unknown) {
  if (!object(settings) || !Object.hasOwn(settings, 'dailyReminderTime')) return true;
  const time = settings.dailyReminderTime;
  return time === '' || isDailyReminderTime(time);
}

export async function readLocalTransfer(file: File, targetId: string): Promise<{ snapshot: UserDataSnapshot; mutations: CloudMutation[] }> {
  const invalid = new Error('Tệp dữ liệu Hỏi Để Yêu không hợp lệ.');
  if (file.size > 8 * 1024 * 1024) throw invalid;
  const value: unknown = await file.text().then(text => JSON.parse(text)).catch(() => { throw invalid; });
  if (!object(value) || value.version !== 1 || typeof value.id !== 'string' || !profileId.test(value.id) ||
      !object(value.snapshot) || !Array.isArray(value.mutations)) throw invalid;
  if (value.id.startsWith('auth:') ? targetId !== value.id : !targetId.startsWith('guest:')) {
    throw new Error('Hãy mở đúng tài khoản hoặc chế độ khách trước khi nhập dữ liệu.');
  }
  const snapshot = value.snapshot;
  if (!object(snapshot.settings) || !object(snapshot.profile) || !object(snapshot.stats) || !object(snapshot.loveCounter) ||
      !hasValidReminderTime(snapshot.settings) ||
      !['updatedAt', 'settingsUpdatedAt', 'profileUpdatedAt', 'statsUpdatedAt', 'loveCounterUpdatedAt'].every(key => timestamp(snapshot[key])) ||
      !['vi', 'en'].includes(String(snapshot.settings.language)) || typeof snapshot.profile.name !== 'string') throw invalid;
  const mutations = value.mutations;
  if (!mutations.every(entry => {
    if (!object(entry) || typeof entry.id !== 'string' || !/^[a-zA-Z0-9_-]{1,120}$/.test(entry.id) ||
        typeof entry.type !== 'string' || !mutationTypes.has(entry.type) || !object(entry.payload) || !timestamp(entry.createdAt)) return false;
    if (entry.type === 'replace_settings') return hasValidReminderTime(entry.payload.settings);
    if (entry.type === 'reset_all' && object(entry.payload.snapshot)) {
      return hasValidReminderTime(entry.payload.snapshot.settings);
    }
    return true;
  })) throw invalid;
  return { snapshot: snapshot as unknown as UserDataSnapshot, mutations: mutations as CloudMutation[] };
}
