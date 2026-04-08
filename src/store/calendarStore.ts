'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { isBefore } from 'date-fns'
import type { CalendarDate, DateRange, Note, SelectionState, NavigationDirection } from '@/types'
import {
  calendarDateToJS,
  isCalendarDateBefore,
  monthKey,
  rangeKey,
} from '@/lib/dateUtils'

// ─── State Shape ──────────────────────────────────────────────────────────────

interface CalendarStore {
  // Viewport
  currentYear: number
  currentMonth: number
  animationDirection: NavigationDirection | null

  // Selection
  dateRange: DateRange
  selectionState: SelectionState
  hoveredDate: CalendarDate | null

  // Notes: keyed by monthKey or rangeKey
  notes: Record<string, Note>

  // Actions
  navigate: (direction: NavigationDirection) => void
  selectDate: (date: CalendarDate) => void
  hoverDate: (date: CalendarDate | null) => void
  clearSelection: () => void
  saveNote: (key: string, content: string) => void
  deleteNote: (key: string) => void
  clearAnimationDirection: () => void
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useCalendarStore = create<CalendarStore>()(
  persist(
    (set, get) => ({
      currentYear: new Date().getFullYear(),
      currentMonth: new Date().getMonth(),
      animationDirection: null,
      dateRange: { start: null, end: null },
      selectionState: 'idle',
      hoveredDate: null,
      notes: {},

      navigate: (direction) => {
        const { currentYear, currentMonth } = get()
        let newYear = currentYear
        let newMonth = currentMonth

        if (direction === 'next') {
          newMonth++
          if (newMonth > 11) { newMonth = 0; newYear++ }
        } else {
          newMonth--
          if (newMonth < 0) { newMonth = 11; newYear-- }
        }

        set({
          currentYear: newYear,
          currentMonth: newMonth,
          animationDirection: direction,
          // Clear selection on navigation
          dateRange: { start: null, end: null },
          selectionState: 'idle',
          hoveredDate: null,
        })
      },

      selectDate: (date) => {
        const { selectionState, dateRange } = get()

        if (selectionState === 'idle' || selectionState === 'selected') {
          // Start new selection
          set({ dateRange: { start: date, end: null }, selectionState: 'selecting' })
        } else {
          // selectionState === 'selecting'
          const start = dateRange.start!
          if (
            date.year === start.year &&
            date.month === start.month &&
            date.day === start.day
          ) {
            // Clicked same date → single day selection
            set({ dateRange: { start, end: date }, selectionState: 'selected' })
          } else {
            // Ensure start < end
            const startDate = calendarDateToJS(start)
            const endDate = calendarDateToJS(date)
            const [from, to] = isBefore(startDate, endDate)
              ? [start, date]
              : [date, start]
            set({ dateRange: { start: from, end: to }, selectionState: 'selected' })
          }
        }
      },

      hoverDate: (date) => set({ hoveredDate: date }),

      clearSelection: () =>
        set({ dateRange: { start: null, end: null }, selectionState: 'idle', hoveredDate: null }),

      saveNote: (key, content) => {
        const { notes } = get()
        const existing = notes[key]
        const now = new Date().toISOString()
        set({
          notes: {
            ...notes,
            [key]: {
              id: existing?.id ?? `note-${Date.now()}`,
              content,
              createdAt: existing?.createdAt ?? now,
              updatedAt: now,
              ...(key.includes('_') ? { rangeKey: key } : { monthKey: key }),
            },
          },
        })
      },

      deleteNote: (key) => {
        const { notes } = get()
        const next = { ...notes }
        delete next[key]
        set({ notes: next })
      },

      clearAnimationDirection: () => set({ animationDirection: null }),
    }),
    {
      name: 'wall-calendar-storage',
      // Only persist notes (not ephemeral UI state)
      partialize: (state) => ({ notes: state.notes }),
    }
  )
)
