import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameDay,
  isSameMonth,
  isToday,
  isWithinInterval,
  isBefore,
  isAfter,
  format,
  getDay,
  addMonths,
  subMonths,
} from 'date-fns'
import type { CalendarDate, DateRange } from '@/types'

// ─── Converters ───────────────────────────────────────────────────────────────

export function calendarDateToJS(cd: CalendarDate): Date {
  return new Date(cd.year, cd.month, cd.day)
}

export function jsToCalendarDate(date: Date): CalendarDate {
  return { year: date.getFullYear(), month: date.getMonth(), day: date.getDate() }
}

export function isSameCalendarDate(a: CalendarDate | null, b: CalendarDate | null): boolean {
  if (!a || !b) return false
  return a.year === b.year && a.month === b.month && a.day === b.day
}

export function isCalendarDateBefore(a: CalendarDate, b: CalendarDate): boolean {
  return isBefore(calendarDateToJS(a), calendarDateToJS(b))
}

// ─── Grid Generation ──────────────────────────────────────────────────────────

export interface CalendarDay {
  date: Date
  calDate: CalendarDate
  isCurrentMonth: boolean
  isToday: boolean
}

export function generateCalendarGrid(year: number, month: number): CalendarDay[][] {
  const monthStart = startOfMonth(new Date(year, month, 1))
  const monthEnd = endOfMonth(monthStart)
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 }) // Sunday
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 0 })

  const allDays = eachDayOfInterval({ start: gridStart, end: gridEnd })
  const weeks: CalendarDay[][] = []

  for (let i = 0; i < allDays.length; i += 7) {
    weeks.push(
      allDays.slice(i, i + 7).map((date) => ({
        date,
        calDate: jsToCalendarDate(date),
        isCurrentMonth: isSameMonth(date, monthStart),
        isToday: isToday(date),
      }))
    )
  }

  return weeks
}

// ─── Selection Helpers ────────────────────────────────────────────────────────

export function isDateInRange(date: Date, range: DateRange): boolean {
  if (!range.start || !range.end) return false
  const start = calendarDateToJS(range.start)
  const end = calendarDateToJS(range.end)
  const [from, to] = isBefore(start, end) ? [start, end] : [end, start]
  return isWithinInterval(date, { start: from, end: to })
}

export function isRangeStart(date: Date, range: DateRange): boolean {
  if (!range.start) return false
  return isSameDay(date, calendarDateToJS(range.start))
}

export function isRangeEnd(date: Date, range: DateRange): boolean {
  if (!range.end) return false
  return isSameDay(date, calendarDateToJS(range.end))
}

export function isRangeEdge(date: Date, range: DateRange): boolean {
  return isRangeStart(date, range) || isRangeEnd(date, range)
}

export function getPreviewRange(range: DateRange, hovered: CalendarDate | null): DateRange {
  if (!range.start || range.end || !hovered) return range
  return { start: range.start, end: hovered }
}

// ─── Key Helpers ──────────────────────────────────────────────────────────────

export function monthKey(year: number, month: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}`
}

export function rangeKey(range: DateRange): string | null {
  if (!range.start || !range.end) return null
  const s = calendarDateToJS(range.start)
  const e = calendarDateToJS(range.end)
  const [from, to] = isBefore(s, e) ? [s, e] : [e, s]
  return `${format(from, 'yyyy-MM-dd')}_${format(to, 'yyyy-MM-dd')}`
}

// ─── Format Helpers ───────────────────────────────────────────────────────────

export function formatMonthYear(year: number, month: number): string {
  return format(new Date(year, month, 1), 'MMMM yyyy')
}

export function formatMonthShort(year: number, month: number): string {
  return format(new Date(year, month, 1), 'MMM')
}

export function formatDateRange(range: DateRange): string {
  if (!range.start) return ''
  if (!range.end) return format(calendarDateToJS(range.start), 'MMM d, yyyy')
  const s = calendarDateToJS(range.start)
  const e = calendarDateToJS(range.end)
  const [from, to] = isBefore(s, e) ? [s, e] : [e, s]
  if (from.getFullYear() === to.getFullYear()) {
    if (from.getMonth() === to.getMonth()) {
      return `${format(from, 'MMM d')} – ${format(to, 'd, yyyy')}`
    }
    return `${format(from, 'MMM d')} – ${format(to, 'MMM d, yyyy')}`
  }
  return `${format(from, 'MMM d, yyyy')} – ${format(to, 'MMM d, yyyy')}`
}

export function getDayCount(range: DateRange): number {
  if (!range.start || !range.end) return 0
  const s = calendarDateToJS(range.start)
  const e = calendarDateToJS(range.end)
  const diff = Math.abs(e.getTime() - s.getTime())
  return Math.round(diff / (1000 * 60 * 60 * 24)) + 1
}

export const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const WEEKDAY_LABELS_SHORT = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
