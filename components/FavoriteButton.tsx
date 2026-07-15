'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function FavoriteButton({ orgId }: { orgId: string }) {
  const [saved, setSaved] = useState(false)
  const [userId, setUserId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return
      setUserId(data.user.id)
      const { data: fav } = await supabase
        .from('favorites')
        .select('id')
        .eq('user_id', data.user.id)
        .eq('org_id', orgId)
        .maybeSingle()
      setSaved(!!fav)
    })
  }, [orgId])

  const toggle = async () => {
    if (!userId) { window.location.href = '/auth/login'; return }
    setLoading(true)
    const supabase = createClient()
    if (saved) {
      await supabase.from('favorites').delete().eq('user_id', userId).eq('org_id', orgId)
      setSaved(false)
    } else {
      await supabase.from('favorites').insert({ user_id: userId, org_id: orgId })
      setSaved(true)
    }
    setLoading(false)
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-all hover:scale-[1.03] disabled:opacity-50"
      style={{
        borderColor: saved ? 'rgba(255,215,0,0.4)' : 'rgba(255,255,255,0.12)',
        background: saved ? 'rgba(255,215,0,0.08)' : 'transparent',
        color: saved ? '#FFD700' : 'rgba(255,255,255,0.45)',
      }}
    >
      {saved ? '★ В избранном' : '☆ В избранное'}
    </button>
  )
}
