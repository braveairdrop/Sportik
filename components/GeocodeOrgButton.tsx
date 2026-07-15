'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function GeocodeOrgButton({ org }: { org: { id: string; name: string; address?: string; city: string; country: string } }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'err'>('idle')

  const handle = async () => {
    setStatus('loading')
    const query = [org.address, org.city, org.country].filter(Boolean).join(', ')
    try {
      const res = await fetch(`/api/geocode?q=${encodeURIComponent(query)}`)
      if (!res.ok) { setStatus('err'); return }
      const { lat, lng } = await res.json()
      const supabase = createClient()
      const { error } = await supabase.from('organizations').update({ lat, lng }).eq('id', org.id)
      if (error) { setStatus('err'); return }
      setStatus('ok')
    } catch {
      setStatus('err')
    }
  }

  if (status === 'ok') return <span className="text-xs text-green-400/70">✓ Координаты сохранены</span>

  return (
    <button
      onClick={handle}
      disabled={status === 'loading'}
      className="text-xs text-yellow-400/60 hover:text-yellow-400 transition-colors disabled:opacity-50"
    >
      {status === 'loading' ? 'Ищем...' : status === 'err' ? '⚠ Повторить' : '📍 Найти на карте'}
    </button>
  )
}
