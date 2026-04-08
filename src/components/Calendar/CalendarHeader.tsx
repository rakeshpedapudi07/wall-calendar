'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react'
import { useCalendarStore } from '@/store/calendarStore'
import { formatMonthYear } from '@/lib/dateUtils'
import type { MonthTheme } from '@/types'
import { cn } from '@/lib/cn'

interface CalendarHeaderProps {
  theme: MonthTheme
}

export function CalendarHeader({ theme }: CalendarHeaderProps) {
  const { currentYear, currentMonth, navigate } = useCalendarStore()
  const label = formatMonthYear(currentYear, currentMonth)

  return (
    <div className="flex items-center justify-between pb-4 border-b border-ink-900/8">
      {/* Month/Year */}
      <div className="flex items-center gap-2.5">
        <div
          className="w-1 h-7 rounded-full flex-shrink-0"
          style={{ background: theme.accentColor }}
        />
        <h1 className="font-display text-xl font-bold text-ink-900 tracking-tight">
          {label}
        </h1>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-1">
        <NavButton
          onClick={() => navigate('prev')}
          aria-label="Previous month"
          accentColor={theme.accentColor}
        >
          <ChevronLeft size={16} strokeWidth={2.5} />
        </NavButton>

        {/* Today button */}
        <button
          onClick={() => {
            const now = new Date()
            // Navigate to today's month
            const store = useCalendarStore.getState()
            const diff =
              (now.getFullYear() - store.currentYear) * 12 +
              (now.getMonth() - store.currentMonth)
            if (diff > 0) {
              for (let i = 0; i < diff; i++) store.navigate('next')
            } else if (diff < 0) {
              for (let i = 0; i < Math.abs(diff); i++) store.navigate('prev')
            }
          }}
          className="px-2.5 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all duration-150 hover:opacity-80"
          style={{
            color: theme.accentColor,
            background: `${theme.accentColor}11`,
          }}
          title="Go to today"
        >
          Today
        </button>

        <NavButton
          onClick={() => navigate('next')}
          aria-label="Next month"
          accentColor={theme.accentColor}
        >
          <ChevronRight size={16} strokeWidth={2.5} />
        </NavButton>
      </div>
    </div>
  )
}

interface NavButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  accentColor: string
  children: React.ReactNode
}

function NavButton({ accentColor, children, ...props }: NavButtonProps) {
  return (
    <motion.button
      {...(props as any)}
      className="w-8 h-8 flex items-center justify-center rounded-lg text-ink-600 transition-all duration-150"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      style={{
        background: 'transparent',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLButtonElement
        el.style.background = `${accentColor}15`
        el.style.color = accentColor
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLButtonElement
        el.style.background = 'transparent'
        el.style.color = ''
      }}
    >
      {children}
    </motion.button>
  )
}
