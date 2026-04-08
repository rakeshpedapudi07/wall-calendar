import React from 'react'

interface SpiralBindingProps {
  className?: string
  ringCount?: number
  accentColor?: string
}

export function SpiralBinding({
  className = '',
  ringCount = 18,
  accentColor = '#4a90c4',
}: SpiralBindingProps) {
  return (
    <div
      className={`relative flex items-center justify-center gap-[12px] px-4 ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: ringCount }).map((_, i) => (
        <div key={i} className="relative flex flex-col items-center" style={{ width: 14 }}>
          {/* Top arch */}
          <div
            className="rounded-t-full border-2 border-b-0"
            style={{
              width: 14,
              height: 8,
              borderColor: accentColor,
              background: `linear-gradient(to bottom, ${accentColor}33, transparent)`,
              boxShadow: `inset 0 1px 2px rgba(0,0,0,0.25)`,
            }}
          />
          {/* Bottom arch */}
          <div
            className="rounded-b-full border-2 border-t-0"
            style={{
              width: 14,
              height: 8,
              borderColor: accentColor,
              background: `linear-gradient(to top, ${accentColor}22, transparent)`,
              marginTop: -1,
            }}
          />
        </div>
      ))}
    </div>
  )
}
