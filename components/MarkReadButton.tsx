'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function MarkReadButton({ id }: { id: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handle = async () => {
    setLoading(true)
    const supabase = createClient()
    await supabase.from('feedback').update({ is_read: true }).eq('id', id)
    router.refresh()
  }

  return (
    <button
      onClick={handle}
      disabled={loading}
      className="text-xs text-white/30 hover:text-green-400/70 transition-colors disabled:opacity-40"
    >
      {loading ? '...' : '✓ Прочитано'}
    </button>
  )
}
