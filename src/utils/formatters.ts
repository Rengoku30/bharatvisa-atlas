import type { TimelineStage, VisaEase } from '../types/visa';

export function formatInr(amount: number): string {
  if (amount <= 0) return '₹0';
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getVisaEaseLabel(ease: VisaEase): string {
  switch (ease) {
    case 'visa-free':
      return 'Visa-Free';
    case 'evisa':
      return 'eVisa / eTA';
    case 'voa':
      return 'Visa on Arrival';
    case 'embassy':
      return 'Embassy Visa';
  }
}

export function getOfficialDomainBadge(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, '');
    return host;
  } catch {
    return url;
  }
}

export interface ComputedStageDate {
  phase: string;
  startLabel: string;
  endLabel: string;
  durationWeeks: [number, number];
  description: string;
  deliverables: string[];
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatMonthYear(date: Date): string {
  return `${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
}

/**
 * Given a target departure / intake month (e.g. "2027-09") and ordered stages,
 * works backwards from the target month to compute recommended start & end dates for every stage.
 */
export function computeBackwardsTimeline(
  targetMonthIso: string,
  stages: TimelineStage[]
): ComputedStageDate[] {
  const [yearStr, monthStr] = targetMonthIso.split('-');
  const year = Number(yearStr) || 2027;
  const monthIdx = Math.max(0, Math.min(11, (Number(monthStr) || 9) - 1));

  // Cursor starts at target arrival date and walks backwards through stages
  let cursorMs = new Date(year, monthIdx, 1).getTime();
  const msPerWeek = 7 * 24 * 60 * 60 * 1000;

  const reversed = [...stages].reverse().map((stage) => {
    const avgWeeks = Math.round((stage.durationWeeks[0] + stage.durationWeeks[1]) / 2);
    const endDate = new Date(cursorMs);
    cursorMs -= avgWeeks * msPerWeek;
    const startDate = new Date(cursorMs);
    return {
      phase: stage.phase,
      startLabel: formatMonthYear(startDate),
      endLabel: formatMonthYear(endDate),
      durationWeeks: stage.durationWeeks,
      description: stage.description,
      deliverables: stage.deliverables,
    };
  });

  return reversed.reverse();
}
