import { exportLocalProfile, listLocalProfiles } from './utils/localTransfer';

const select = document.querySelector<HTMLSelectElement>('#profiles')!;
const button = document.querySelector<HTMLButtonElement>('#export')!;
const status = document.querySelector('#status')!;

try {
  const profiles = listLocalProfiles();
  for (const { id, name } of profiles) {
    select.add(new Option(`${name} (${id.startsWith('guest:') ? 'Khách' : 'Tài khoản'})`, id));
  }
  select.disabled = button.disabled = profiles.length === 0;
  if (!profiles.length) status.textContent = 'Không tìm thấy dữ liệu trên trình duyệt này.';
} catch {
  status.textContent = 'Không đọc được dữ liệu đã lưu. Vui lòng dùng cửa sổ và hồ sơ trình duyệt cũ.';
}

button.addEventListener('click', () => {
  try {
    exportLocalProfile(select.value);
    status.textContent = 'Tệp tải xuống có thể chứa thông tin cá nhân. Hãy giữ tệp ở nơi riêng tư.';
  } catch {
    status.textContent = 'Chưa thể tải dữ liệu. Vui lòng thử lại.';
  }
});
