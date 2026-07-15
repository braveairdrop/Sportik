'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

interface Props {
  id: string
  type: 'topic' | 'reply'
  redirectTo?: string
}

export default function DeleteForumItemButton({ id, type, redirectTo }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handle = async () => {
    if (!confirm(type === 'topic' ? 'Удалить тему и все ответы?' : 'Удалить ответ?')) return
    setLoading(true)
    const supabase = createClient()
    const table = type === 'topic' ? 'forum_topics' : 'forum_replies'
    await supabase.from(table).delete().eq('id', id)
    if (redirectTo) router.push(redirectTo)
    else router.refresh()
  }

  return (
    <button
      onClick={handle}
      disabled={loading}
      className="text-[11px] text-white/20 hover:text-red-400/70 transition-colors flex-none"
    >
      {loading ? '...' : 'удалить'}
    </button>
  )
}
