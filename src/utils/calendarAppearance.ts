export const CALENDAR_DEEP_MEMBER_COLORS = [
  '#e11d48',
  '#0f766e',
  '#4f46e5',
  '#b45309',
  '#7e22ce',
  '#15803d',
  '#0369a1',
  '#be185d',
  '#c2410c',
  '#4338ca',
] as const;

export const CALENDAR_BRIGHT_MEMBER_COLORS = [
  '#f43f5e',
  '#fb7185',
  '#f472b6',
  '#fb923c',
  '#fbbf24',
  '#84cc16',
  '#2dd4bf',
  '#38bdf8',
  '#a78bfa',
] as const;

export const CALENDAR_MEMBER_COLORS = [
  ...CALENDAR_DEEP_MEMBER_COLORS,
  ...CALENDAR_BRIGHT_MEMBER_COLORS,
] as const;

export function isHexColor(value: string) {
  return /^#[0-9a-f]{6}$/i.test(value);
}

export function areCalendarMemberColorsUnique(colors: string[]) {
  return colors.length === new Set(colors.map(color => color.toLowerCase())).size;
}

export function getNextAvailableCalendarColor(usedColors: string[]) {
  const used = new Set(usedColors.map(color => color.toLowerCase()));
  return CALENDAR_MEMBER_COLORS.find(color => !used.has(color.toLowerCase())) || CALENDAR_MEMBER_COLORS[0];
}

function getRelativeLuminance(color: string) {
  const channels = [1, 3, 5].map(start => {
    const channel = Number.parseInt(color.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

export function getContrastRatio(firstColor: string, secondColor: string) {
  if (!isHexColor(firstColor) || !isHexColor(secondColor)) return 1;
  const firstLuminance = getRelativeLuminance(firstColor);
  const secondLuminance = getRelativeLuminance(secondColor);
  const lighter = Math.max(firstLuminance, secondLuminance);
  const darker = Math.min(firstLuminance, secondLuminance);
  return (lighter + 0.05) / (darker + 0.05);
}

export function getReadableTextColor(backgroundColor: string) {
  if (!isHexColor(backgroundColor)) return '#ffffff';
  const darkText = '#18181b';
  const lightText = '#ffffff';
  return getContrastRatio(backgroundColor, darkText) >= getContrastRatio(backgroundColor, lightText)
    ? darkText
    : lightText;
}

export function getCalendarColorErrorMessage(message: string, lang: 'vi' | 'en') {
  const normalized = message.toLowerCase();

  if (
    normalized.includes('calendar membership is required')
    || normalized.includes('permission denied')
    || normalized.includes('row-level security')
  ) {
    return lang === 'en'
      ? 'You do not have permission to change this calendar palette.'
      : 'Bạn không có quyền thay đổi bảng màu của lịch này.';
  }
  if (
    normalized.includes('include every member')
    || normalized.includes('update was incomplete')
  ) {
    return lang === 'en'
      ? 'Calendar members changed. Reload the calendar and try again.'
      : 'Thành viên lịch vừa thay đổi. Hãy tải lại lịch rồi thử lại.';
  }
  if (normalized.includes('must be different')) {
    return lang === 'en'
      ? 'Each person needs a different color.'
      : 'Mỗi người cần có một màu khác nhau.';
  }
  if (
    normalized.includes('invalid calendar member color')
    || normalized.includes('invalid calendar color map')
  ) {
    return lang === 'en'
      ? 'One of the selected colors is invalid.'
      : 'Một trong các màu đã chọn không hợp lệ.';
  }
  if (
    normalized.includes('could not find the function')
    || normalized.includes('schema cache')
  ) {
    return lang === 'en'
      ? 'Calendar colors are not ready on the server yet.'
      : 'Tính năng màu lịch chưa được cập nhật trên máy chủ.';
  }

  return lang === 'en'
    ? 'Could not save the calendar palette. Please try again.'
    : 'Chưa thể lưu bảng màu. Vui lòng thử lại.';
}
