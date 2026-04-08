'use client'

import React, { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DayCell } from './DayCell'
import { generateCalendarGrid, WEEKDAY_LABELS } from '@/lib/dateUtils'
import { getHolidayForDay } from '@/lib/calendarData'
import { useCalendarStore } from '@/store/calendarStore'
import type { MonthTheme } from '@/types'
import { cn } from '@/lib/cn'

interface CalendarGridProps {
  theme: MonthTheme
}

const gridVariants = {
  enterFromRight: { x: 40, opacity: 0 },
  enterFromLeft: { x: -40, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exitToLeft: { x: -40, opacity: 0 },
  exitToRight: { x: 40, opacity: 0 },
}

export function CalendarGrid({ theme }: CalendarGridProps) {
  const {
    currentYear,
    currentMonth,
    dateRange,
    selectionState,
    hoveredDate,
    animationDirection,
    selectDate,
    hoverDate,
    clearAnimationDirection,
  } = useCalendarStore()

  const weeks = useMemo(
    () => generateCalendarGrid(currentYear, currentMonth),
    [currentYear, currentMonth]
  )

  const isSelecting = selectionState === 'selecting'
  const gridKey = `${currentYear}-${currentMonth}`

  return (
    <div className="flex flex-col gap-1 w-full">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 mb-1">
        {WEEKDAY_LABELS.map((label, i) => (
          <div
            key={label}
            className={cn(
              'text-center text-xs font-mono uppercase tracking-widest py-1.5',
              i === 0 || i === 6 ? 'text-ink-600/50' : 'text-ink-800/40'
            )}
          >
            {label}
          </div>
        ))}
      </div>

      {/* Calendar days */}
      <AnimatePresence
        mode="wait"
        initial={false}
        onExitComplete={clearAnimationDirection}
      >
        <motion.div
          key={gridKey}
          role="grid"
          aria-label={`Calendar for ${new Date(currentYear, currentMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`}
          className="flex flex-col gap-0.5"
          variants={gridVariants}
          initial={animationDirection === 'next' ? 'enterFromRight' : animationDirection === 'prev' ? 'enterFromLeft' : 'center'}
          animate="center"
          exit={animationDirection === 'next' ? 'exitToLeft' : 'exitToRight'}
          transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
        >
          {weeks.map((week, wi) => (
            <div
              key={wi}
              role="row"
              className="grid grid-cols-7"
            >
              {week.map((day) => {
                const holiday = getHolidayForDay(day.calDate.month, day.calDate.day)
                return (
                  <DayCell
                    key={`${day.calDate.year}-${day.calDate.month}-${day.calDate.day}`}
                    day={day}
                    dateRange={dateRange}
                    hoveredDate={hoveredDate}
                    isSelecting={isSelecting}
                    holiday={holiday}
                    accentColor={theme.accentColor}
                    onSelect={selectDate}
                    onHover={hoverDate}
                  />
                )
              })}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
