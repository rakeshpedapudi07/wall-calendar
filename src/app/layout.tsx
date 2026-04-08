import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Wall Calendar — Interactive Date Range Picker',
  description:
    'A premium wall calendar component with date range selection, notes, and beautiful month imagery.',
  keywords: ['calendar', 'date picker', 'date range', 'wall calendar', 'react', 'nextjs'],
  authors: [{ name: 'Wall Calendar' }],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f0ead8',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
