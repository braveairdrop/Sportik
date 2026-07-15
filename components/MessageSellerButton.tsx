'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

interface Props {
  listingId: string
  listingTitle: string
  sellerId: string
}

export default function MessageSellerButton({ listingId, listingTitle, sellerId }: Props) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  async function handleSend() {
    const trimmed = text.trim()
    if (!trimmed) return
    setSending(true)
    setError('')

    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        setSending(false)
        router.push('/auth/login')
        return
      }

      if (user.id === sellerId) {
        setError('Нельзя написать себе — это ваше объявление.')
        setSending(false)
        return
      }

      const { error: err } = await supabase.from('messages').insert({
        listing_id: listingId,
        listing_title: listingTitle,
        from_user_id: user.id,
        to_user_id: sellerId,
        body: trimmed,
      })

      if (err) {
        console.error('[MessageSeller] insert error:', err)
        setError(`Ошибка: ${err.message} (code: ${err.code})`)
      } else {
        setSent(true)
        setText('')
      }
    } catch (e: any) {
      console.error('[MessageSeller] exception:', e)
      setError(`Неожиданная ошибка: ${e?.message ?? String(e)}`)
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-green-500/20 p-4 text-center"
        style={{ background: 'rgba(0,200,150,0.06)' }}>
        <p className="text-green-400 font-semibold text-sm mb-1">✓ Сообщение отправлено</p>
        <p className="text-white/35 text-xs">Продавец ответит вам в разделе «Сообщения» в кабинете</p>
        <button
          onClick={() => { setSent(false); setOpen(false) }}
          className="mt-3 text-xs text-white/30 hover:text-white/60 transition-colors"
        >
          Написать ещё
        </button>
      </div>
    )
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90"
        style={{ background: 'rgba(255,215,0,0.12)', border: '1px solid rgba(255,215,0,0.25)', color: '#FFD700' }}
      >
        ✉ Написать продавцу
      </button>
    )
  }

  return (
    <div className="rounded-xl border border-yellow-400/20 p-4 space-y-3"
      style={{ background: 'rgba(255,215,0,0.04)' }}>
      <div className="flex items-center justify-between">
        <p className="text-white/60 text-sm font-semibold">Сообщение продавцу</p>
        <button
          onClick={() => { setOpen(false); setError('') }}
          className="text-white/25 hover:text-white/50 text-sm transition-colors"
        >✕</button>
      </div>

      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Здравствуйте, интересует ваш товар..."
        rows={4}
        autoFocus
        style={{
          width: '100%', padding: '11px 14px', borderRadius: 10,
          border: error ? '1px solid rgba(255,80,80,0.4)' : '1px solid rgba(255,255,255,0.1)',
          background: 'rgba(255,255,255,0.05)',
          color: '#fff', fontSize: 14, outline: 'none', resize: 'vertical',
          boxSizing: 'border-box',
        }}
      />

      {error && (
        <div className="rounded-lg border border-red-500/20 px-3 py-2"
          style={{ background: 'rgba(255,50,50,0.08)' }}>
          <p className="text-red-400 text-xs leading-relaxed">{error}</p>
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => { setOpen(false); setError('') }}
          className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white/40 hover:text-white/60 border border-white/8 transition-all"
        >
          Отмена
        </button>
        <button
          onClick={handleSend}
          disabled={sending || !text.trim()}
          className="flex-1 py-2.5 rounded-xl text-sm font-bold text-black transition-all hover:opacity-90 disabled:opacity-40"
          style={{ background: '#FFD700' }}
        >
          {sending ? 'Отправка...' : 'Отправить'}
        </button>
      </div>
    </div>
  )
}
