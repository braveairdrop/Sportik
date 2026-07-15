'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import RichTextArea from './RichTextArea'

export default function ForumReplyForm({ topicId, userEmail }: { topicId: string; userEmail: string }) {
  const router = useRouter()
  const [body, setBody] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!body.trim()) return
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { error: replyErr } = await supabase.from('forum_replies').insert({
      topic_id: topicId,
      user_id: user.id,
      user_email: user.email,
      body: body.trim(),
    })

    if (replyErr) { setError(replyErr.message); setLoading(false); return }

    await supabase.rpc('increment_replies', { topic_id: topicId })

    setBody('')
    setLoading(false)
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 p-5" style={{ background: 'rgba(255,255,255,0.03)' }}>
      <p className="text-xs text-white/30 uppercase tracking-wider mb-3">Ваш ответ</p>
      <RichTextArea
        value={body}
        onChange={setBody}
        placeholder="Напишите ответ..."
        rows={4}
        extraClass="mb-3"
      />
      {error && <p className="text-red-400/70 text-xs mb-3">{error}</p>}
      <div className="flex items-center justify-between">
        <p className="text-xs text-white/20">{userEmail.split('@')[0]}</p>
        <button
          type="submit"
          disabled={loading || !body.trim()}
          className="px-5 py-2 rounded-xl text-sm font-bold text-black transition-opacity hover:opacity-90 disabled:opacity-40"
          style={{ background: '#FFD700' }}
        >
          {loading ? 'Отправка...' : 'Ответить'}
        </button>
      </div>
    </form>
  )
}
