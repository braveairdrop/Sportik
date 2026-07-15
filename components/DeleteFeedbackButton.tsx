'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function DeleteFeedbackButton({ id }: { id: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handle = async () => {
    if (!confirm('Удалить сообщение?')) return
    setLoading(true)
    const supabase = createClient()
    await supabase.from('feedback').delete().eq('id', id)
    router.refresh()
  }

  return (
    <button
      onClick={handle}
      disabled={loading}
      className="text-xs text-white/20 hover:text-red-400/70 transition-colors disabled:opacity-40"
    >
      {loading ? '...' : 'удалить'}
    </button>
  )
}
