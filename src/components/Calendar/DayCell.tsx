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

  const isHighlighted = isEdge || isInRange
  const isPreview = isSelecting && isInRange && !isEdge

  const handleClick = () => {
    onSelect(calDate)
  }

  return (
    <div
      role="gridcell"
      aria-label={`${date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })}${holiday ? `, ${holiday.name}` : ''}`}
      aria-selected={isEdge || isInRange}
      className={cn(
        'relative group flex items-center justify-center h-9 cursor-pointer select-none',
      )}
      onClick={handleClick}
      onMouseEnter={() => onHover(calDate)}
      onMouseLeave={() => onHover(null)}
      tabIndex={isCurrentMonth ? 0 : -1}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      {/* Range background */}
      {isInRange && !isEdge && (
        <div
          className="absolute inset-y-1 left-0 right-0"
          style={{ background: `${accentColor}1a` }}
        />
      )}

      {isStart && !isSingleDay && (
        <div
          className="absolute inset-y-1 left-1/2 right-0"
          style={{ background: `${accentColor}1a` }}
        />
      )}

      {isEnd && !isSingleDay && (
        <div
          className="absolute inset-y-1 left-0 right-1/2"
          style={{ background: `${accentColor}1a` }}
        />
      )}

      {/* Day circle */}
      <motion.div
        className={cn(
          'relative z-10 w-8 h-8 flex items-center justify-center rounded-full',
          'text-sm transition-all duration-150',

          !isCurrentMonth && 'text-ink-900/20',
          isCurrentMonth && !isHighlighted && 'text-ink-800 hover:bg-ink-900/10',

          isEdge && 'text-white font-semibold',
          isInRange && !isEdge && 'text-ink-800',

          isToday && !isEdge && 'font-bold'
        )}
        style={{
          background: isEdge ? accentColor : undefined,
          boxShadow:
            isToday && !isEdge
              ? `0 0 0 2px ${accentColor}`
              : undefined,
        }}
        whileTap={{ scale: 0.9 }}
      >
        {/* Day number */}
        <span
          style={{
            color: isToday && !isEdge ? accentColor : undefined,
          }}
        >
          {calDate.day}
        </span>
      </motion.div>

      {/* Holiday dot */}
      {holiday && isCurrentMonth && (
        <div
          className="absolute bottom-1 w-1 h-1 rounded-full"
          style={{
            background: isEdge ? 'white' : accentColor,
          }}
          title={holiday.name}
        />
      )}

      {/* Tooltip */}
      {holiday && isHovered && (
        <div className="absolute -top-8 px-2 py-1 text-xs bg-black text-white rounded">
          {holiday.name}
        </div>
      )}
    </div>
  )
})