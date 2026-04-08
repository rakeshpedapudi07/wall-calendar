// ─── Core Calendar Types ─────────────────────────────────────────────────────

export interface CalendarDate {
  year: number
  month: number // 0-indexed
  day: number
}

export type SelectionState = 'idle' | 'selecting' | 'selected'

export interface DateRange {
  start: CalendarDate | null
  end: CalendarDate | null
}

export interface Note {
  id: string
  content: string
  createdAt: string
  updatedAt: string
  rangeKey?: string // e.g. "2024-01-05_2024-01-10"
  monthKey?: string // e.g. "2024-01"
}

export interface Holiday {
  month: number // 0-indexed
  day: number
  name: string
  type: 'national' | 'observance' | 'cultural'
}

export interface MonthTheme {
  name: string
  imageUrl: string
  imageAlt: string
  accentColor: string
  textColor: string
  season: 'spring' | 'summer' | 'autumn' | 'winter' | 'monsoon'
}

export type NavigationDirection = 'prev' | 'next'

// ─── Store Types ─────────────────────────────────────────────────────────────

export interface CalendarState {
  currentYear: number
  currentMonth: number
  dateRange: DateRange
  selectionState: SelectionState
  hoveredDate: CalendarDate | null
  notes: Record<string, Note>
  animationDirection: NavigationDirection | null
}

export type CalendarAction =
  | { type: 'NAVIGATE'; direction: NavigationDirection }
  | { type: 'SELECT_DATE'; date: CalendarDate }
  | { type: 'HOVER_DATE'; date: CalendarDate | null }
  | { type: 'CLEAR_SELECTION' }
  | { type: 'SAVE_NOTE'; key: string; content: string }
  | { type: 'DELETE_NOTE'; key: string }
  | { type: 'SET_ANIMATION_DONE' }
