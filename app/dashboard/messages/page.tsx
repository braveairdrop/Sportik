'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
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

type Thread = {
  key: string
  listingId: string
  listingTitle: string
  otherId: string
  otherName: string
  lastMessage: string
  lastAt: string
  unread: number
}

function timeAgo(iso: string) {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (diff < 60) return 'только что'
  if (diff < 3600) return `${Math.floor(diff / 60)} мин. назад`
  if (diff < 86400) return `${Math.floor(diff / 3600)} ч. назад`
  return `${Math.floor(diff / 86400)} дн. назад`
}

export default function MessagesPage() {
  const router = useRouter()
  const [userId, setUserId] = useState('')
  const [threads, setThreads] = useState<Thread[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { router.push('/auth/login'); return }
      const uid = data.user.id
      setUserId(uid)

      const { data: msgs } = await supabase
        .from('messages')
        .select('*')
        .or(`from_user_id.eq.${uid},to_user_id.eq.${uid}`)
        .order('created_at', { ascending: false })

      if (!msgs) { setLoading(false); return }

      // Собираем уникальных участников для получения имён
      const otherIds = [...new Set(msgs.map((m: Message) =>
        m.from_user_id === uid ? m.to_user_id : m.from_user_id
      ))]

      const { data: profiles } = await supabase
        .from('user_profiles')
        .select('id, display_name')
        .in('id', otherIds)

      const nameMap: Record<string, string> = {}
      profiles?.forEach((p: any) => { nameMap[p.id] = p.display_name || 'Участник' })

      // Группируем по (listing_id + otherId)
      const map = new Map<string, Thread>()
      msgs.forEach((m: Message) => {
        const otherId = m.from_user_id === uid ? m.to_user_id : m.from_user_id
        const key = `${m.listing_id}__${[uid, otherId].sort().join('__')}`
        if (!map.has(key)) {
          map.set(key, {
            key,
            listingId: m.listing_id,
            listingTitle: m.listing_title || 'Объявление',
            otherId,
            otherName: nameMap[otherId] || 'Участник',
            lastMessage: m.body,
            lastAt: m.created_at,
            unread: (!m.read && m.to_user_id === uid) ? 1 : 0,
          })
        } else {
          const t = map.get(key)!
          if (!m.read && m.to_user_id === uid) t.unread++
        }
      })

      setThreads([...map.values()])
      setLoading(false)
    })
  }, [router])

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 pb-16">

        <div className="flex items-center gap-3 mb-8">
          <Link href="/dashboard" className="text-white/30 hover:text-white/60 text-sm transition-colors">← Кабинет</Link>
          <span className="text-white/15">/</span>
          <h1 className="text-white font-black text-xl">Сообщения</h1>
        </div>

        {loading && (
          <div className="text-center py-20 text-white/20 text-sm">Загрузка...</div>
        )}

        {!loading && threads.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/10 p-12 text-center">
            <p className="text-4xl mb-3">✉️</p>
            <p className="text-white/30 text-sm">Сообщений пока нет</p>
            <p className="text-white/15 text-xs mt-1">Они появятся, когда кто-то напишет вам по объявлению</p>
          </div>
        )}

        <div className="space-y-2">
          {threads.map(t => (
            <Link
              key={t.key}
              href={`/dashboard/messages/${encodeURIComponent(t.key)}`}
              className="flex items-start gap-4 rounded-xl border px-4 py-3.5 hover:border-white/15 transition-all"
              style={{
                background: t.unread > 0 ? 'rgba(255,215,0,0.04)' : 'rgba(255,255,255,0.02)',
                borderColor: t.unread > 0 ? 'rgba(255,215,0,0.15)' : 'rgba(255,255,255,0.07)',
              }}
            >
              {/* Аватар */}
              <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-black flex-shrink-0 text-sm"
                style={{ background: '#FFD700' }}>
                {t.otherName[0].toUpperCase()}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <p className="text-white font-semibold text-sm truncate">{t.otherName}</p>
                  <span className="text-white/25 text-xs flex-shrink-0">{timeAgo(t.lastAt)}</span>
                </div>
                <p className="text-white/35 text-xs truncate mb-1">{t.listingTitle}</p>
                <p className="text-white/50 text-xs line-clamp-1">{t.lastMessage}</p>
              </div>

              {t.unread > 0 && (
                <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-black text-black flex-shrink-0"
                  style={{ background: '#FFD700' }}>
                  {t.unread}
                </div>
              )}
            </Link>
          ))}
        </div>

      </div>
    </div>
  )
}
