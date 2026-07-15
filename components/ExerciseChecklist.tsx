'use client'

import { useState, useEffect } from 'react'
import type { ExerciseLevel } from './SportPageLayout'

interface Props {
  exercises: ExerciseLevel[]
  storageKey: string
  accentColor: string
}

export default function ExerciseChecklist({ exercises, storageKey, accentColor }: Props) {
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`ex-${storageKey}`)
      if (saved) setChecked(JSON.parse(saved))
    } catch {}
  }, [storageKey])

  const toggle = (key: string) => {
    setChecked(prev => {
      const next = { ...prev, [key]: !prev[key] }
      try { localStorage.setItem(`ex-${storageKey}`, JSON.stringify(next)) } catch {}
      return next
    })
  }

  const totalCount = exercises.reduce((s, l) => s + l.exercises.length, 0)
  const doneCount = Object.values(checked).filter(Boolean).length

  return (
    <div>
      {/* Прогресс-бар */}
      {doneCount > 0 && (
        <div className="mb-6 rounded-2xl border border-white/8 p-4 flex items-center gap-4">
          <div className="flex-1 h-2 rounded-full bg-white/8 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${(doneCount / totalCount) * 100}%`, background: accentColor }}
            />
          </div>
          <span className="text-sm font-bold flex-none" style={{ color: accentColor }}>
            {doneCount}/{totalCount}
          </span>
          {doneCount === totalCount && (
            <span className="text-sm font-bold text-white/60 flex-none">🏆 Всё выполнено!</span>
          )}
        </div>
      )}

      <div className="space-y-8">
        {exercises.map(lvl => (
          <div key={lvl.level}>
            <div className="flex items-center gap-4 mb-4">
              <div className="px-4 py-1.5 rounded-full text-sm font-black" style={{ background: lvl.color + '20', color: lvl.color }}>
                {lvl.levelShort}
              </div>
              <div>
                <h3 className="font-black text-white text-lg">{lvl.level}</h3>
                <p className="text-sm text-white/30">{lvl.sublabel}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {lvl.exercises.map(ex => {
                const key = `${lvl.levelShort}__${ex.name}`
                const done = !!checked[key]
                return (
                  <div
                    key={ex.name}
                    className="rounded-xl border p-5 transition-all cursor-pointer select-none"
                    style={{
                      borderColor: done ? lvl.color + '50' : lvl.color + '20',
                      background: done ? lvl.color + '12' : lvl.color + '06',
                    }}
                    onClick={() => toggle(key)}
                  >
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <h4 className="font-bold text-white text-base flex-1">{ex.name}</h4>
                      <div className="flex items-center gap-2 flex-none">
                        <span className="text-xs font-bold px-2 py-0.5 rounded-md" style={{ background: lvl.color + '20', color: lvl.color }}>
                          {ex.duration}
                        </span>
                        <div
                          className="w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all flex-none"
                          style={{
                            borderColor: done ? lvl.color : 'rgba(255,255,255,0.2)',
                            background: done ? lvl.color : 'transparent',
                          }}
                        >
                          {done && <span className="text-black text-xs font-black leading-none">✓</span>}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-white/50 leading-relaxed mb-3">{ex.desc}</p>
                    <div className="flex items-start gap-2 pt-2 border-t border-white/5">
                      <span className="text-xs font-bold" style={{ color: lvl.color }}>💡</span>
                      <p className="text-xs text-white/35 leading-relaxed">{ex.tip}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
