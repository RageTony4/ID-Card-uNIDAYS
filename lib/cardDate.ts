import type { StudentInfo } from '../types';

const MONTH_NAME_MAP: Record<string, number> = {
  jan: 0, january: 0,
  feb: 1, february: 1,
  mar: 2, march: 2,
  apr: 3, april: 3,
  may: 4,
  jun: 5, june: 5,
  jul: 6, july: 6,
  aug: 7, august: 7,
  sep: 8, sept: 8, september: 8,
  oct: 9, october: 9,
  nov: 10, november: 10,
  dec: 11, december: 11
};

const twoDigits = (value: number) => String(value).padStart(2, '0');

// The editor and randomizer use day-first dates. Allow ISO and unambiguous
// US input as well. Do not let Date.parse roll impossible dates into next month.
export function parseMatchingExpiryDate(value = '', issueDate = '', academicYear = '') {
  const years = (academicYear || '').match(/\d{4}/g);
  const fallbackYear = Number(years?.[years.length - 1]) ||
    Number((issueDate || '').match(/\d{4}/)?.[0] || new Date().getFullYear()) + 1;
  const missing = { year: fallbackYear, full: '—', monthYear: '—', valid: false };
  const raw = (value || '').trim().toLowerCase();
  if (/[,./-]\s*[,./-]/.test(raw)) return missing;
  const parts = raw.split(/[\s,./-]+/);
  if (parts.some(part => !/^(?:\d{1,2}|\d{4}|[a-z]+)$/.test(part))) return missing;
  let day: number | undefined;
  let month: number;
  let year: number;
  const monthNumber = (s: string) => Object.hasOwn(MONTH_NAME_MAP, s) ? MONTH_NAME_MAP[s] + 1 : Number(s);

  if (parts.length === 2 && /^\d{4}$/.test(parts[1])) {
    month = monthNumber(parts[0]);
    year = Number(parts[1]);
  } else if (parts.length === 3) {
    const [first, second, third] = parts;
    if (/^\d{4}$/.test(first)) {
      year = Number(first);
      month = monthNumber(second);
      day = Number(third);
    } else {
      if (!/^(?:\d{2}|\d{4})$/.test(third)) return missing;
      year = Number(third) + (third.length === 2 ? 2000 : 0);
      const monthFirst = Object.hasOwn(MONTH_NAME_MAP, first) || Number(second) > 12;
      month = monthNumber(monthFirst ? first : second);
      day = Number(monthFirst ? second : first);
    }
  } else {
    return missing;
  }

  if (year < 1000 || !Number.isInteger(month) || month < 1 || month > 12) return missing;
  if (day !== undefined && (!Number.isInteger(day) || day < 1 || day > new Date(Date.UTC(year, month, 0)).getUTCDate())) {
    return missing;
  }
  const monthYear = `${twoDigits(month)}/${year}`;
  const full = day === undefined ? monthYear : `${twoDigits(month)}/${twoDigits(day)}/${year}`;
  return { year, full, monthYear, valid: true };
}

export function cardExpiry({ validUntil, issueDate, academicYear }: StudentInfo) {
  return parseMatchingExpiryDate(validUntil, issueDate, academicYear);
}
