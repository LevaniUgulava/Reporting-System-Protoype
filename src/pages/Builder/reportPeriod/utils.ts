import {
  differenceInCalendarDays,
  differenceInCalendarMonths,
  endOfMonth,
  format,
  isFirstDayOfMonth,
  isLastDayOfMonth,
  isSameMonth,
  isSameYear,
  parseISO,
  startOfMonth,
  subDays,
  subMonths,
  subYears,
} from 'date-fns'
import type { DateRange, Report } from '@/pages/Builder/types'

export const toIsoDate = (date: Date) => format(date, 'yyyy-MM-dd')

export const toDates = ({ from, to }: DateRange) => ({ from: parseISO(from), to: parseISO(to) })

const toRange = (from: Date, to: Date): DateRange => ({ from: toIsoDate(from), to: toIsoDate(to) })

const isWholeMonths = (from: Date, to: Date) => isFirstDayOfMonth(from) && isLastDayOfMonth(to)

/** The month of `date`, cut at `lastDay` when the month isn't over yet. */
export const getMonthRange = (date: Date, lastDay: Date) => {
  const end = endOfMonth(date)
  return toRange(startOfMonth(date), end > lastDay ? lastDay : end)
}

/** Whole months are compared with whole months, other periods with the same number of days before them. */
export const getPreviousRange = (period: DateRange): DateRange => {
  const { from, to } = toDates(period)
  if (isWholeMonths(from, to)) {
    const months = differenceInCalendarMonths(to, from) + 1
    return toRange(subMonths(from, months), endOfMonth(subMonths(from, 1)))
  }
  const days = differenceInCalendarDays(to, from) + 1
  return toRange(subDays(from, days), subDays(from, 1))
}

/** The end of February differs, so whole months stay whole. */
const getLastYearRange = (period: DateRange): DateRange => {
  const { from, to } = toDates(period)
  const end = subYears(to, 1)
  return toRange(subYears(from, 1), isWholeMonths(from, to) ? endOfMonth(end) : end)
}

export const getComparisonRange = ({ period, comparison }: Pick<Report, 'period' | 'comparison'>): DateRange => {
  if (comparison.type === 'custom') return comparison.range
  return comparison.type === 'previous' ? getPreviousRange(period) : getLastYearRange(period)
}

export const formatDay = (day: string) => format(parseISO(day), 'MMM d, yyyy')

/** "October 2026", "Jul – Sep 2026", "Oct 1 – 15, 2026" or "Dec 20, 2025 – Jan 5, 2026". */
export const formatPeriod = (period: DateRange) => {
  const { from, to } = toDates(period)
  const isOneYear = isSameYear(from, to)
  if (isWholeMonths(from, to)) {
    if (isSameMonth(from, to)) return format(from, 'MMMM yyyy')
    return `${format(from, isOneYear ? 'MMM' : 'MMM yyyy')} – ${format(to, 'MMM yyyy')}`
  }
  if (period.from === period.to) return formatDay(period.from)
  return `${format(from, isOneYear ? 'MMM d' : 'MMM d, yyyy')} – ${format(to, isSameMonth(from, to) ? 'd, yyyy' : 'MMM d, yyyy')}`
}

/** Short comparison for KPI cards: "Sep", or "Oct 2025" when the year is another one. */
export const formatComparison = (report: Pick<Report, 'period' | 'comparison'>) => {
  const range = getComparisonRange(report)
  const { from, to } = toDates(range)
  if (!isWholeMonths(from, to) || !isSameMonth(from, to)) return formatPeriod(range)
  return format(from, isSameYear(to, parseISO(report.period.to)) ? 'MMM' : 'MMM yyyy')
}

/** The name a report gets until the team types its own, e.g. "EE · October 2026". */
export const getDefaultTitle = (clientMark: string, period: DateRange) => `${clientMark} · ${formatPeriod(period)}`

/** The name as part of a link. Georgian letters are kept. */
export const toSlug = (title: string) => title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'report'

/** "Dec 24, 2026, 14:05" */
export const formatDateTime = (isoDate: string) => format(parseISO(isoDate), 'MMM d, yyyy, HH:mm')
