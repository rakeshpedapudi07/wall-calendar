import { CalendarContainer } from '@/components/Calendar/CalendarContainer'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-10 md:py-16">
      {/* Ambient background */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 20% 10%, rgba(201,151,58,0.08) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 80% 90%, rgba(30,111,168,0.07) 0%, transparent 60%),
            linear-gradient(160deg, #f5edd8 0%, #ede4cc 40%, #e8dfc8 100%)
          `,
        }}
      />

      {/* Subtle grid pattern */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Page heading */}
      <div className="mb-8 text-center">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-ink-900/80 tracking-tight mb-2">
          Wall Calendar
        </h1>
        <p className="font-body text-sm text-ink-700/40 tracking-wide">
          Select a date range · Add notes · Navigate months
        </p>
      </div>

      {/* Calendar */}
      <div className="w-full max-w-5xl">
        <CalendarContainer />
      </div>
    </main>
  )
}
