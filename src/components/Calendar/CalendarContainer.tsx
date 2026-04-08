'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ImageHero } from '@/components/Hero/ImageHero'
import { CalendarHeader } from '@/components/Calendar/CalendarHeader'
import { CalendarGrid } from '@/components/Calendar/CalendarGrid'
import { RangeInfo } from '@/components/Calendar/RangeInfo'
import { NotesPanel } from '@/components/Notes/NotesPanel'
import { SpiralBinding } from '@/components/UI/SpiralBinding'
import { useCalendarStore } from '@/store/calendarStore'
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation'
import { getThemeForMonth } from '@/lib/calendarData'

export function CalendarContainer() {
  const { currentYear, currentMonth, animationDirection } = useCalendarStore()
  useKeyboardNavigation()

  const theme = getThemeForMonth(currentMonth)

  return (
    <motion.div
      className="w-full max-w-5xl mx-auto"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Calendar Card */}
      <div
        className="relative rounded-2xl overflow-hidden shadow-calendar"
        style={{
          background: 'linear-gradient(145deg, #fdfcf7 0%, #f9f6ed 100%)',
        }}
      >
        {/* Paper texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-0 opacity-40"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Spiral binding at top */}
        <div className="relative z-10 bg-gradient-to-b from-ink-900/8 to-transparent py-2.5">
          <SpiralBinding accentColor={theme.accentColor} ringCount={20} />
        </div>

        {/* Main layout: hero + calendar side by side on desktop */}
        <div className="relative z-10 flex flex-col md:flex-row min-h-[520px]">
          {/* LEFT: Hero Image */}
          <div className="md:w-[42%] flex-shrink-0">
            <ImageHero
              theme={theme}
              monthName={theme.name}
              year={currentYear}
              direction={animationDirection}
            />
          </div>

          {/* RIGHT: Calendar + Notes */}
          <div className="flex-1 flex flex-col p-5 md:p-7 gap-5 overflow-hidden">
            {/* Calendar section */}
            <div className="flex flex-col gap-3">
              <CalendarHeader theme={theme} />
              <RangeInfo theme={theme} />
              <CalendarGrid theme={theme} />
            </div>

            {/* Divider */}
            <div
              className="h-px w-full"
              style={{ background: `linear-gradient(to right, transparent, ${theme.accentColor}33, transparent)` }}
            />

            {/* Notes section */}
            <div className="flex-1">
              <NotesPanel theme={theme} />
            </div>
          </div>
        </div>

        {/* Bottom decorative rule */}
        <div
          className="relative z-10 h-1.5 w-full"
          style={{ background: `linear-gradient(to right, ${theme.accentColor}55, ${theme.accentColor}, ${theme.accentColor}55)` }}
        />
      </div>

      {/* Keyboard shortcuts hint */}
      <p className="text-center text-xs font-mono text-ink-900/25 mt-4 tracking-widest">
        ← → ↑ ↓ navigate · Enter select · Esc clear · PgUp/PgDn month
      </p>
    </motion.div>
  )
}
