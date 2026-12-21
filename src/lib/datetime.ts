export const BUSINESS_TIME_ZONE = "America/Chicago";

export function todayInBusinessTimeZone(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: BUSINESS_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function isIsoDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function isPastBusinessDate(value: string, now = new Date()): boolean {
  return isIsoDate(value) && value < todayInBusinessTimeZone(now);
}

export function formatClockTime(value: string | null): string | null {
  if (!value) return null;
  const match = value.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
  if (!match) return value;

  const hours = Number(match[1]);
  const minutes = match[2];
  if (!Number.isFinite(hours)) return value;

  const period = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  return `${hour12}:${minutes} ${period}`;
}
