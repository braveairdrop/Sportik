'use client'

import { usePathname } from 'next/navigation'

const HIDDEN_PATHS = ['/map']

const LEFT  = ['⚽', '🏊', '🥊', '🏃', '🤸', '🎯']
const RIGHT = ['🏋️', '🎾', '🏀', '⛷️', '🚴', '🏆']

const LEFT_ROTATE  = [-12, 8, -6, 14, -9, 5]
const RIGHT_ROTATE = [10, -7, 13, -4, 9, -11]

export default function SideDecorations() {
  const pathname = usePathname()
  if (HIDDEN_PATHS.some(p => pathname.startsWith(p))) return null

  return (
    <>
      {/* Левая колонка */}
      <div
        className="hidden xl:flex flex-col gap-9 fixed left-4 2xl:left-10 top-1/2 -translate-y-1/2 select-none pointer-events-none z-0"
        aria-hidden
      >
        {LEFT.map((em, i) => (
          <span
            key={em}
            className="text-5xl 2xl:text-6xl"
            style={{
              opacity: 0.17 + i * 0.025,
              transform: `rotate(${LEFT_ROTATE[i]}deg)`,
            }}
          >
            {em}
          </span>
        ))}
      </div>

      {/* Правая колонка */}
      <div
        className="hidden xl:flex flex-col gap-9 fixed right-4 2xl:right-10 top-1/2 -translate-y-1/2 select-none pointer-events-none z-0"
        aria-hidden
      >
        {RIGHT.map((em, i) => (
          <span
            key={em}
            className="text-5xl 2xl:text-6xl"
            style={{
              opacity: 0.17 + i * 0.025,
              transform: `rotate(${RIGHT_ROTATE[i]}deg)`,
            }}
          >
            {em}
          </span>
        ))}
      </div>
    </>
  )
}
