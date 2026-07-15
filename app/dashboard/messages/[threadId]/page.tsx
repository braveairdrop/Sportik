'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

type Message = {
  id: string
  listing_id: string
  listing_title: string
  from_user_id: string
  to_user_id: string
  body: string
  read: boolean
  created_at: string
}

function formatTime(iso: string) {
  const d = new Date(iso)
  const now = new Date()
  const isToday = d.toDateString() === now.toDateString()
  if (isToday) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  return d.toLocaleDateString([], { day: 'numeric', month: 'short' }) +
    ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function ThreadPage() {
  const router = useRouter()
  const params = useParams()
  const threadKey = decodeURIComponent(params.threadId as string)

  const [userId, setUserId] = useState('')
  const [otherId, setOtherId] = useState('')
  const [otherName, setOtherName] = useState('')
  const [myName, setMyName] = useState('')
  const [listingId, setListingId] = useState('')
  const [listingTitle, setListingTitle] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const [loading, setLoading] = useState(true)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { router.push('/auth/login'); return }
      const uid = data.user.id
      setUserId(uid)

      const parts = threadKey.split('__')
      const lId = parts[0]
      const userIds = parts.slice(1)
      const other = userIds.find(id => id !== uid) ?? ''
      setListingId(lId)
      setOtherId(other)

      const { data: msgs } = await supabase
        .from('messages')
        .select('*')
        .eq('listing_id', lId)
        .or(`and(from_user_id.eq.${uid},to_user_id.eq.${other}),and(from_user_id.eq.${other},to_user_id.eq.${uid})`)
        .order('created_at', { ascending: true })

      if (msgs && msgs.length > 0) {
        setMessages(msgs)
        setListingTitle(msgs[0].listing_title || 'Объявление')
        const unreadIds = msgs.filter((m: Message) => !m.read && m.to_user_id === uid).map((m: Message) => m.id)
        if (unreadIds.length > 0) {
          await supabase.from('messages').update({ read: true }).in('id', unreadIds)
        }
      }

      // Загружаем имена обоих участников параллельно
      const [{ data: otherProfile }, { data: myProfile }] = await Promise.all([
        supabase.from('user_profiles').select('display_name').eq('id', other).single(),
        supabase.from('user_profiles').select('display_name').eq('id', uid).single(),
      ])
      setOtherName(otherProfile?.display_name || 'Участник')
      setMyName(myProfile?.display_name || 'Я')

      setLoading(false)
    })
  }, [threadKey, router])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (!userId || !otherId || !listingId) return
    const supabase = createClient()
    const channel = supabase
      .channel('thread_' + threadKey)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `listing_id=eq.${listingId}`,
      }, async (payload) => {
        const m = payload.new as Message
        const isOurs = (m.from_user_id === userId && m.to_user_id === otherId) ||
                       (m.from_user_id === otherId && m.to_user_id === userId)
        if (!isOurs) return
        setMessages(prev => [...prev, m])
        if (m.to_user_id === userId) {
          await supabase.from('messages').update({ read: true }).eq('id', m.id)
        }
      })
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [userId, otherId, listingId, threadKey])

  async function handleSend() {
    if (!text.trim() || sending) return
    setSending(true)
    const supabase = createClient()
    const { data: inserted } = await supabase.from('messages').insert({
      listing_id: listingId,
      listing_title: listingTitle,
      from_user_id: userId,
      to_user_id: otherId,
      body: text.trim(),
    }).select().single()

    if (inserted) setMessages(prev => [...prev, inserted])
    setText('')
    setSending(false)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Шапка треда */}
      <div className="sticky top-16 z-30 border-b border-white/5"
        style={{ background: 'rgba(15,14,13,0.95)', backdropFilter: 'blur(12px)' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3">
          <Link href="/dashboard/messages" className="text-white/30 hover:text-white/60 transition-colors text-sm">←</Link>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-black text-xs flex-shrink-0"
            style={{ background: '#FFD700' }}>
            {otherName[0]?.toUpperCase() ?? '?'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-white font-bold text-sm leading-tight">{otherName}</p>
            <Link href={`/market/${listingId}`}
              className="text-white/30 text-xs hover:text-white/55 transition-colors truncate block">
              {listingTitle} ↗
            </Link>
          </div>
        </div>
      </div>

      {/* Сообщения */}
      <div className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 py-6 space-y-1">
        {loading && <p className="text-center text-white/20 text-sm py-10">Загрузка...</p>}

        {!loading && messages.length === 0 && (
          <p className="text-center text-white/20 text-sm py-10">Нет сообщений</p>
        )}

        {messages.map((m, i) => {
          const isMine = m.from_user_id === userId
          const prevMsg = messages[i - 1]
          const senderChanged = !prevMsg || prevMsg.from_user_id !== m.from_user_id
          const showTime = i === 0 ||
            new Date(m.created_at).getTime() - new Date(prevMsg.created_at).getTime() > 300_000
          const senderLabel = isMine ? myName : otherName

          return (
            <div key={m.id}>
              {showTime && (
                <p className="text-center text-white/20 text-xs my-4">{formatTime(m.created_at)}</p>
              )}
              {senderChanged && !showTime && <div className="h-3" />}
              <div className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
                {senderChanged && (
                  <p className="text-[11px] font-semibold mb-1 px-1"
                    style={{ color: isMine ? 'rgba(255,215,0,0.55)' : 'rgba(255,255,255,0.35)' }}>
                    {senderLabel}
                  </p>
                )}
                <div
                  className="max-w-xs sm:max-w-sm rounded-2xl px-4 py-2.5 text-sm leading-relaxed"
                  style={isMine
                    ? { background: 'rgba(255,215,0,0.18)', border: '1px solid rgba(255,215,0,0.2)', color: '#fff', borderBottomRightRadius: 4 }
                    : { background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff', borderBottomLeftRadius: 4 }
                  }
                >
                  {m.body}
                </div>
              </div>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      {/* Поле ввода */}
      <div className="sticky bottom-0 border-t border-white/5"
        style={{ background: 'rgba(15,14,13,0.97)', backdropFilter: 'blur(12px)' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-3 flex gap-2 items-end">
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Сообщение... (Enter — отправить)"
            rows={1}
            style={{
              flex: 1, padding: '10px 14px', borderRadius: 14,
              border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)',
              color: '#fff', fontSize: 14, outline: 'none', resize: 'none',
              maxHeight: 120, overflowY: 'auto',
            }}
            onInput={e => {
              const t = e.currentTarget
              t.style.height = 'auto'
              t.style.height = Math.min(t.scrollHeight, 120) + 'px'
            }}
          />
          <button
            onClick={handleSend}
            disabled={sending || !text.trim()}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-black font-black text-lg disabled:opacity-30 hover:opacity-90 transition-all flex-shrink-0"
            style={{ background: '#FFD700' }}
          >
            ↑
          </button>
        </div>
      </div>
    </div>
  )
}
