'use client'

import React, { memo } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import type { CalendarDay } from '@/lib/dateUtils'
import type { DateRange, CalendarDate, Holiday } from '@/types'
import {
  isRangeStart,
  isRangeEnd,
  isDateInRange,
  isSameCalendarDate,
  getPreviewRange,
} from '@/lib/dateUtils'

interface DayCellProps {
  day: CalendarDay
  dateRange: DateRange
  hoveredDate: CalendarDate | null
  isSelecting: boolean
  holiday: Holiday | undefined
  accentColor: string
  onSelect: (date: CalendarDate) => void
  onHover: (date: CalendarDate | null) => void
}

export const DayCell = memo(function DayCell({
  day,
  dateRange,
  hoveredDate,
  isSelecting,
  holiday,
  accentColor,
  onSelect,
  onHover,
}: DayCellProps) {
  const { date, calDate, isCurrentMonth, isToday } = day

  // Build preview range when in "selecting" state
  const displayRange =
    isSelecting && hoveredDate
      ? getPreviewRange(dateRange, hoveredDate)
      : dateRange

  const isStart = isRangeStart(date, displayRange)
  const isEnd = isRangeEnd(date, displayRange)
  const isInRange = isDateInRange(date, displayRange)
  const isEdge = isStart || isEnd
  const isHovered = isSameCalendarDate(calDate, hoveredDate)
  const isSingleDay =
    displayRange.start &&
    displayRange.end &&
    isSameCalendarDate(displayRange.start, displayRange.end)

  // Determine visual state
  const isHighlighted = isEdge || isInRange
  const isPreview = isSelecting && isInRange && !isEdge

  const handleClick = () => {
    if (isCurrentMonth || true) onSelect(calDate) // Allow out-of-month selection
  }

  return (
    <div
      role="gridcell"
      aria-label={`${date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}${holiday ? `, ${holiday.name}` : ''}${isStart ? ', range start' : ''}${isEnd ? ', range end' : ''}${isInRange ? ', within selected range' : ''}`}
      aria-selected={isEdge || isInRange}
      className={cn(
        'relative group flex items-center justify-center',
        // Range background extends across the full cell width
        'h-9 cursor-pointer select-none',
        // Range stripe background (full width)
        isInRange && !isEdge && 'before:absolute before:inset-y-1 before:left-0 before:right-0 before:rounded-none',
        isStart && !isSingleDay && 'before:absolute before:inset-y-1 before:left-1/2 before:right-0',
        isEnd && !isSingleDay && 'before:absolute before:inset-y-1 before:left-0 before:right-1/2',
      )}
      style={{
        ['--before-bg' as string]: isHighlighted
          ? `${accentColor}22`
          : 'transparent',
      }}
      onClick={handleClick}
      onMouseEnter={() => onHover(calDate)}
      onMouseLeave={() => onHover(null)}
      tabIndex={isCurrentMonth ? 0 : -1}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      {/* Range fill behind the number */}
      {isInRange && !isEdge && (
        <div
          className="absolute inset-y-1 left-0 right-0 pointer-events-none"
          style={{ background: `${accentColor}1a` }}
        />
      )}
      {isStart && !isSingleDay && (
        <div
          className="absolute inset-y-1 left-1/2 right-0 pointer-events-none"
          style={{ background: `${accentColor}1a` }}
        />
      )}
      {isEnd && !isSingleDay && (
        <div
          className="absolute inset-y-1 left-0 right-1/2 pointer-events-none"
          style={{ background: `${accentColor}1a` }}
        />
      )}

      {/* Day number circle */}
      <motion.div
        className={cn(
          'relative z-10 w-8 h-8 flex items-center justify-center rounded-full',
          'text-sm font-body transition-all duration-150',
          // Base state
          !isCurrentMonth && 'text-ink-900/20',
          isCurrentMonth && !isHighlighted && 'text-ink-800 hover:bg-ink-900/8',
          // Today ring
          isToday && !isEdge && [
            'font-semibold ring-2 ring-offset-0',
          ],
          // Edge (start/end) state
          isEdge && 'text-white font-semibold shadow-day-selected',
          // Preview in-range
          isPreview && 'text-ink-800',
          // Range between states
          isInRange && !isEdge && 'text-ink-800/90',
        )}
        style={{
          background: isEdge ? accentColor : undefined,
          ringColor: isToday && !isEdge ? accentColor : undefined,
        }}
        whileTap={{ scale: 0.88 }}
        transition={{ duration: 0.1 }}
      >
        {/* Today ring */}
        {isToday && !isEdge && (
          <span
            className="absolute inset-0 rounded-full ring-2"
            style={{ ringColor: accentColor, borderColor: accentColor, border: `2px solid ${accentColor}` }}
          />
        )}

        <span
          className={cn(
            'relative z-10 leading-none',
            isToday && !isEdge && 'font-bold',
          )}
          style={{ color: isToday && !isEdge ? accentColor : undefined }}
        >
          {calDate.day}
        </span>
      </motion.div>

      {/* Holiday dot */}
      {holiday && isCurrentMonth && (
        <div
          className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
          style={{ background: isEdge ? 'rgba(255,255,255,0.8)' : accentColor }}
          title={holiday.name}
        />
      )}

      {/* Hover tooltip for holiday */}
      {holiday && isCurrentMonth && isHovered && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-50 px-2 py-1 rounded text-xs bg-ink-900 text-white whitespace-nowrap pointer-events-none shadow-lg">
          {holiday.name}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-ink-900" />
        </div>
      )}
    </div>
  )
})
