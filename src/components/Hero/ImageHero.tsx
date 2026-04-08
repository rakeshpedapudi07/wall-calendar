'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import type { MonthTheme } from '@/types'
import { cn } from '@/lib/cn'

interface ImageHeroProps {
  theme: MonthTheme
  monthName: string
  year: number
  direction: 'prev' | 'next' | null
}

const variants = {
  enterFromRight: { x: '100%', opacity: 0 },
  enterFromLeft: { x: '-100%', opacity: 0 },
  center: { x: 0, opacity: 1 },
  exitToLeft: { x: '-40%', opacity: 0 },
  exitToRight: { x: '40%', opacity: 0 },
}

export function ImageHero({ theme, monthName, year, direction }: ImageHeroProps) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="relative w-full overflow-hidden rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none aspect-[4/3] md:aspect-auto md:h-full">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={theme.imageUrl}
          className="absolute inset-0"
          initial={direction === 'next' ? variants.enterFromRight : variants.enterFromLeft}
          animate={variants.center}
          exit={direction === 'next' ? variants.exitToLeft : variants.exitToRight}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        >
          {!imgError ? (
            <Image
              src={theme.imageUrl}
              alt={theme.imageAlt}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
              onError={() => setImgError(true)}
            />
          ) : (
            <div
              className="w-full h-full"
              style={{
                background: `linear-gradient(135deg, ${theme.accentColor}44, ${theme.accentColor}88)`,
              }}
            />
          )}

          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/20 hidden md:block" />

          {/* Month/Year badge */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 p-5 md:p-6"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            {/* Season tag */}
            <span
              className="inline-block text-xs font-mono uppercase tracking-[0.2em] px-2 py-0.5 rounded mb-2 text-white/80"
              style={{ background: `${theme.accentColor}66` }}
            >
              {theme.season}
            </span>

            <div className="flex items-end gap-3">
              <div>
                <p className="text-white/60 font-body text-sm tracking-widest uppercase">
                  {year}
                </p>
                <h2
                  className="text-white font-display text-3xl md:text-4xl font-bold leading-none tracking-tight drop-shadow-lg"
                  style={{ textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}
                >
                  {monthName}
                </h2>
              </div>

              {/* Color accent bar */}
              <div
                className="mb-1 h-8 w-1.5 rounded-full flex-shrink-0"
                style={{ background: theme.accentColor }}
              />
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Season icon overlay */}
      <div className="absolute top-4 right-4 text-2xl opacity-70" aria-hidden>
        {theme.season === 'winter' && '❄️'}
        {theme.season === 'spring' && '🌸'}
        {theme.season === 'summer' && '☀️'}
        {theme.season === 'autumn' && '🍂'}
        {theme.season === 'monsoon' && '🌧️'}
      </div>
    </div>
  )
}
