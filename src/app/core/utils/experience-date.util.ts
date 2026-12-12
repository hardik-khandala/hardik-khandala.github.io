import { Role, YearMonth } from '../models/experience.model';

const MONTH_NAMES = [
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
] as const;

function toMonthOrdinal(yyyyMM: YearMonth): number {
  const [yearStr, monthStr] = yyyyMM.split('-');
  return Number(yearStr) * 12 + Number(monthStr);
}

/** Formats a YYYY-MM string (e.g. '2025-07') as 'JUL 2025' without constructing a Date. */
export function monthLabel(yyyyMM: YearMonth): string {
  const [yearStr, monthStr] = yyyyMM.split('-');
  const monthIndex = Number(monthStr) - 1;
  const month = MONTH_NAMES[monthIndex] ?? '';
  return `${month} ${yearStr}`;
}

/** Formats a start/end YearMonth range, rendering null end dates as PRESENT. */
export function formatRange(start: YearMonth, end: YearMonth | null): string {
  const startLabel = monthLabel(start);
  const endLabel = end === null ? 'PRESENT' : monthLabel(end);
  return `${startLabel} — ${endLabel}`;
}

/** Computes the earliest start and latest end across a company's roles without using Date. */
export function companyRange(
  roles: readonly Pick<Role, 'startDate' | 'endDate'>[]
): { start: YearMonth; end: YearMonth | null } {
  let earliestStart = roles[0].startDate;
  let latestEnd: YearMonth | null = roles[0].endDate;

  for (const role of roles) {
    if (toMonthOrdinal(role.startDate) < toMonthOrdinal(earliestStart)) {
      earliestStart = role.startDate;
    }

    if (latestEnd === null || role.endDate === null) {
      latestEnd = null;
    } else if (toMonthOrdinal(role.endDate) > toMonthOrdinal(latestEnd)) {
      latestEnd = role.endDate;
    }
  }

  return { start: earliestStart, end: latestEnd };
}
