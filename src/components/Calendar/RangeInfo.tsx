'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CalendarRange } from 'lucide-react'
import { useCalendarStore } from '@/store/calendarStore'
import { formatDateRange, getDayCount } from '@/lib/dateUtils'
import type { MonthTheme } from '@/types'

interface RangeInfoProps {
  theme: MonthTheme
}

export function RangeInfo({ theme }: RangeInfoProps) {
  const { dateRange, selectionState, clearSelection } = useCalendarStore()

  const isSelecting = selectionState === 'selecting'
  const hasSelection = selectionState === 'selected' && dateRange.start && dateRange.end
  const rangeLabel = formatDateRange(dateRange)
  const dayCount = getDayCount(dateRange)

  return (
    <AnimatePresence mode="wait">
      {(isSelecting || hasSelection) && (
        <motion.div
          key={selectionState}
          initial={{ opacity: 0, y: -8, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -4, height: 0 }}
          transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
          className="overflow-hidden"
        >
          <div
            className="flex items-center gap-3 px-3 py-2 rounded-xl mb-3 text-sm"
            style={{ background: `${theme.accentColor}12` }}
          >
            <CalendarRange size={14} style={{ color: theme.accentColor, flexShrink: 0 }} />

            <div className="flex-1 min-w-0">
              {isSelecting ? (
                <span className="text-ink-600/60 italic text-xs font-body">
                  Click a second date to complete range…
                </span>
              ) : (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-body text-ink-800 text-xs font-medium truncate">
                    {rangeLabel}
                  </span>
                  {dayCount > 1 && (
                    <span
                      className="text-xs font-mono px-1.5 py-0.5 rounded-md"
                      style={{
                        background: `${theme.accentColor}20`,
                        color: theme.accentColor,
                      }}
                    >
                      {dayCount} days
                    </span>
                  )}
                </div>
              )}
            </div>

            {hasSelection && (
              <button
                onClick={clearSelection}
                className="flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-full transition-all hover:bg-ink-900/10 text-ink-600/50 hover:text-ink-900"
                aria-label="Clear selection"
              >
                <X size={11} strokeWidth={2.5} />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
