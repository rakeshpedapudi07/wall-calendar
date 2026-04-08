'use client'

import { useEffect, useCallback } from 'react'
import { useCalendarStore } from '@/store/calendarStore'
import { jsToCalendarDate } from '@/lib/dateUtils'
import { addDays, subDays, addWeeks, subWeeks } from 'date-fns'

/**
 * Keyboard navigation for the calendar.
 * Arrow keys move the hovered/focused date.
 * Enter selects the current focused date.
 * Escape clears the selection.
 */
export function useKeyboardNavigation() {
  const { hoveredDate, hoverDate, selectDate, clearSelection, navigate } =
    useCalendarStore()

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Don't intercept if typing in an input/textarea
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      )
        return

      switch (e.key) {
        case 'ArrowRight': {
          e.preventDefault()
          if (!hoveredDate) {
            hoverDate(jsToCalendarDate(new Date()))
          } else {
            const next = addDays(
              new Date(hoveredDate.year, hoveredDate.month, hoveredDate.day),
              1
            )
            hoverDate(jsToCalendarDate(next))
          }
          break
        }
        case 'ArrowLeft': {
          e.preventDefault()
          if (!hoveredDate) {
            hoverDate(jsToCalendarDate(new Date()))
          } else {
            const prev = subDays(
              new Date(hoveredDate.year, hoveredDate.month, hoveredDate.day),
              1
            )
            hoverDate(jsToCalendarDate(prev))
          }
          break
        }
        case 'ArrowDown': {
          e.preventDefault()
          if (!hoveredDate) {
            hoverDate(jsToCalendarDate(new Date()))
          } else {
            const next = addWeeks(
              new Date(hoveredDate.year, hoveredDate.month, hoveredDate.day),
              1
            )
            hoverDate(jsToCalendarDate(next))
          }
          break
        }
        case 'ArrowUp': {
          e.preventDefault()
          if (!hoveredDate) {
            hoverDate(jsToCalendarDate(new Date()))
          } else {
            const prev = subWeeks(
              new Date(hoveredDate.year, hoveredDate.month, hoveredDate.day),
              1
            )
            hoverDate(jsToCalendarDate(prev))
          }
          break
        }
        case 'Enter': {
          e.preventDefault()
          if (hoveredDate) selectDate(hoveredDate)
          break
        }
        case 'Escape': {
          e.preventDefault()
          clearSelection()
          break
        }
        case 'PageDown': {
          e.preventDefault()
          navigate('next')
          break
        }
        case 'PageUp': {
          e.preventDefault()
          navigate('prev')
          break
        }
      }
    },
    [hoveredDate, hoverDate, selectDate, clearSelection, navigate]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])
}
