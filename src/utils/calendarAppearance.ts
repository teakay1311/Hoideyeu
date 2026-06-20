export const CALENDAR_MEMBER_COLORS = [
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

export function getReadableTextColor(backgroundColor: string) {
  if (!isHexColor(backgroundColor)) return '#ffffff';
  const red = Number.parseInt(backgroundColor.slice(1, 3), 16);
  const green = Number.parseInt(backgroundColor.slice(3, 5), 16);
  const blue = Number.parseInt(backgroundColor.slice(5, 7), 16);
  const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
  return luminance > 0.58 ? '#18181b' : '#ffffff';
}
