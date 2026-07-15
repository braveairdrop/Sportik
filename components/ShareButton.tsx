'use client'

import { useState } from 'react'

export default function ShareButton({ title }: { title: string }) {
  const [state, setState] = useState<'idle' | 'copied'>('idle')

  const handleShare = async () => {
    const url = window.location.href
    const text = `${title} — Sportik`
    if (typeof navigator !== 'undefined' && navigator.share) {
      try { await navigator.share({ title: text, url }) } catch {}
    } else {
      await navigator.clipboard.writeText(url)
      setState('copied')
      setTimeout(() => setState('idle'), 2000)
    }
  }

  return (
    <button
      onClick={handleShare}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:scale-[1.03] active:scale-95"
      style={{
        background: state === 'copied' ? 'rgba(0,200,150,0.15)' : 'rgba(255,255,255,0.07)',
        border: `1px solid ${state === 'copied' ? 'rgba(0,200,150,0.35)' : 'rgba(255,255,255,0.12)'}`,
        color: state === 'copied' ? '#00C896' : 'rgba(255,255,255,0.55)',
      }}
    >
      {state === 'copied' ? '✓ Скопировано' : '↗ Поделиться'}
    </button>
  )
}
