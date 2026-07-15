import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'только что'
  if (m < 60) return `${m} мин. назад`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h} ч. назад`
  const d = Math.floor(h / 24)
  if (d < 7) return `${d} дн. назад`
  return new Date(dateStr).toLocaleDateString('ru', { day: 'numeric', month: 'short' })
}

export default async function CategoryPage({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params
  const category = decodeURIComponent(cat)
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: topics } = await supabase
    .from('forum_topics')
    .select('id, title, category, created_at, replies_count, user_email')
    .eq('category', category)
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-16">

        <div className="flex items-center gap-2 text-xs text-white/30 mb-5">
          <Link href="/forum" className="hover:text-white/60 transition-colors">Форум</Link>
          <span>/</span>
          <span className="text-white/60">{category}</span>
        </div>

        <div className="flex items-center justify-between mb-5">
          <h1 className="text-xl font-black text-white">{category}</h1>
          {user && (
            <Link href="/forum/new" className="px-4 py-2 rounded-lg text-sm font-bold text-black hover:opacity-90" style={{ background: '#FFD700' }}>
              + Новая тема
            </Link>
          )}
        </div>

        <div className="rounded-xl overflow-hidden border border-white/8">
          <div className="hidden sm:grid grid-cols-[1fr_100px_140px] gap-4 px-5 py-2.5" style={{ background: 'rgba(255,255,255,0.04)' }}>
            <span className="text-[10px] text-white/30 uppercase tracking-wider">Тема</span>
            <span className="text-[10px] text-white/30 uppercase tracking-wider text-center">Ответы</span>
            <span className="text-[10px] text-white/30 uppercase tracking-wider text-right">Последний пост</span>
          </div>

          {!topics?.length ? (
            <div className="px-5 py-10 text-center">
              <p className="text-white/25 text-sm">В этом разделе пока нет тем</p>
            </div>
          ) : (
            topics.map((topic, i) => (
              <div key={topic.id}>
                <div className="h-px bg-white/5" />
                <Link
                  href={`/forum/${topic.id}`}
                  className="grid grid-cols-1 sm:grid-cols-[1fr_100px_140px] gap-2 sm:gap-4 px-5 py-3.5 hover:bg-white/4 transition-colors group"
                  style={{ background: i % 2 === 0 ? 'rgba(255,255,255,0.015)' : 'transparent' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full flex-none" style={{ background: topic.replies_count > 0 ? '#00C896' : '#555' }} />
                    <div>
                      <p className="text-white/85 text-sm font-semibold group-hover:text-white transition-colors">{topic.title}</p>
                      <p className="text-white/30 text-xs mt-0.5">{topic.user_email?.split('@')[0]}</p>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center justify-center">
                    <span className="text-sm font-bold text-white/50">{topic.replies_count}</span>
                  </div>
                  <div className="hidden sm:flex items-center justify-end">
                    <span className="text-xs text-white/30">{timeAgo(topic.created_at)}</span>
                  </div>
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
