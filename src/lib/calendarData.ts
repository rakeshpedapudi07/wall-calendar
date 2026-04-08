import type { MonthTheme, Holiday } from '@/types'

// ─── Month Themes (Unsplash images, no API key needed) ────────────────────────

export const MONTH_THEMES: MonthTheme[] = [
  {
    name: 'January',
    imageUrl: 'https://images.unsplash.com/photo-1608889175114-8e2cba3c7c3e?auto=format&fit=crop&w=1200&q=90',
    imageAlt: 'Winter fog morning',
    accentColor: '#4a90c4',
    textColor: '#1a3a5c',
    season: 'winter',
  },
  {
    name: 'February',
    imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=90',
    imageAlt: 'Cool winter morning',
    accentColor: '#7b8cde',
    textColor: '#2d1f5c',
    season: 'winter',
  },
  {
    name: 'March',
    imageUrl: 'https://images.unsplash.com/photo-1524594081293-190a2fe0baae?auto=format&fit=crop&w=1200&q=90',
    imageAlt: 'Spring flowers',
    accentColor: '#e88fa3',
    textColor: '#5c1a2e',
    season: 'spring',
  },
  {
    name: 'April',
    imageUrl: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=1200&q=90',
    imageAlt: 'Blooming garden',
    accentColor: '#e85d8e',
    textColor: '#5c0a2e',
    season: 'spring',
  },
  {
    name: 'May',
    imageUrl: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=90',
    imageAlt: 'Hot sunny landscape',
    accentColor: '#f97316',
    textColor: '#5c2d00',
    season: 'summer',
  },
  {
    name: 'June',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90',
    imageAlt: 'Bright summer sky',
    accentColor: '#f59e0b',
    textColor: '#5c3a00',
    season: 'summer',
  },
  {
    name: 'July',
    imageUrl: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=90',
    imageAlt: 'Rainy monsoon day',
    accentColor: '#0ea5e9',
    textColor: '#083344',
    season: 'monsoon',
  },
  {
    name: 'August',
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1200&q=90',
    imageAlt: 'Green monsoon fields',
    accentColor: '#22c55e',
    textColor: '#14532d',
    season: 'monsoon',
  },
  {
    name: 'September',
    imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=90',
    imageAlt: 'Cloudy sky clearing',
    accentColor: '#3b82f6',
    textColor: '#1e3a8a',
    season: 'monsoon',
  },
  {
    name: 'October',
    imageUrl: 'https://images.unsplash.com/photo-1476041800959-2f6bb412c8ce?auto=format&fit=crop&w=1200&q=90',
    imageAlt: 'Autumn festive vibe',
    accentColor: '#f97316',
    textColor: '#7c2d12',
    season: 'autumn',
  },
  {
    name: 'November',
    imageUrl: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=90',
    imageAlt: 'Golden autumn nature',
    accentColor: '#a16207',
    textColor: '#422006',
    season: 'autumn',
  },
  {
    name: 'December',
    imageUrl: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?auto=format&fit=crop&w=1200&q=90',
    imageAlt: 'Winter morning',
    accentColor: '#2563eb',
    textColor: '#1e1a5c',
    season: 'winter',
  },
]

// ─── US Holidays (fixed-date only for simplicity) ─────────────────────────────

export const HOLIDAYS: Holiday[] = [
  { month: 0, day: 1, name: "New Year's Day", type: 'national' },
  { month: 1, day: 14, name: "Valentine's Day", type: 'cultural' },
  { month: 2, day: 17, name: "St. Patrick's Day", type: 'cultural' },
  { month: 6, day: 4, name: 'Independence Day', type: 'national' },
  { month: 9, day: 31, name: 'Halloween', type: 'cultural' },
  { month: 10, day: 11, name: 'Veterans Day', type: 'national' },
  { month: 11, day: 24, name: 'Christmas Eve', type: 'observance' },
  { month: 11, day: 25, name: 'Christmas Day', type: 'national' },
  { month: 11, day: 31, name: "New Year's Eve", type: 'observance' },
]

export function getHolidaysForMonth(month: number): Holiday[] {
  return HOLIDAYS.filter((h) => h.month === month)
}

export function getHolidayForDay(month: number, day: number): Holiday | undefined {
  return HOLIDAYS.find((h) => h.month === month && h.day === day)
}

export function getThemeForMonth(month: number): MonthTheme {
  return MONTH_THEMES[month] ?? MONTH_THEMES[0]
}
