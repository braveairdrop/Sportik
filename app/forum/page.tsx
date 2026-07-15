import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

const CATEGORIES = ['Спорт', 'Творчество', 'Обучение', 'Советы', 'Вопросы', 'Общее']

const categoryIcon: Record<string, string> = {
  'Спорт': '⚽',
  'Творчество': '🎨',
  'Обучение': '📚',
  'Советы': '💡',
  'Вопросы': '❓',
  'Общее': '💬',
}

const categoryDesc: Record<string, string> = {
  'Спорт': 'Секции, тренировки, соревнования',
  'Творчество': 'Рисование, музыка, театр',
  'Обучение': 'Подготовка к школе, репетиторы',
  'Советы': 'Опыт родителей и тренеров',
  'Вопросы': 'Вопросы и ответы',
  'Общее': 'Свободное общение',
}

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

export default async function ForumPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: allTopics } = await supabase
    .from('forum_topics')
    .select('id, title, category, created_at, replies_count, user_email')
    .order('created_at', { ascending: false })
    .limit(200)

  const topics = allTopics ?? []

  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-16">

        {/* Шапка */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-black text-white">Форум Sportik</h1>
            <p className="text-white/30 text-xs mt-0.5">Сообщество родителей и тренеров</p>
          </div>
          {user ? (
            <Link
              href="/forum/new"
              className="px-4 py-2 rounded-lg text-sm font-bold text-black hover:opacity-90 transition-opacity"
              style={{ background: '#FFD700' }}
            >
              + Новая тема
            </Link>
          ) : (
            <Link href="/auth/login" className="px-4 py-2 rounded-lg text-sm border border-white/15 text-white/50 hover:text-white transition-all">
              Войти
            </Link>
          )}
        </div>

        {/* Разделы */}
        <div className="rounded-xl overflow-hidden border border-white/8">
          {CATEGORIES.map((cat, ci) => {
            const catTopics = topics.filter(t => t.category === cat)
            const last = catTopics[0]
            return (
              <div key={cat}>
                {ci > 0 && <div className="h-px bg-white/6" />}

                {/* Заголовок раздела */}
                <div className="flex items-center gap-4 px-5 py-4" style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <div className="text-2xl w-10 text-center flex-none">{categoryIcon[cat]}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-white text-sm">{cat}</p>
                    <p className="text-white/30 text-xs">{categoryDesc[cat]}</p>
                  </div>
                  <div className="hidden sm:flex items-center gap-6 text-xs text-white/25 flex-none">
                    <span>{catTopics.length} тем</span>
                    {last && (
                      <span className="text-right">
                        Последнее: <span className="text-white/40">{timeAgo(last.created_at)}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Темы раздела */}
                {catTopics.length > 0 && (
                  <div>
                    {/* Заголовок таблицы */}
                    <div className="hidden sm:grid grid-cols-[1fr_100px_140px] gap-4 px-5 py-2 border-t border-white/5" style={{ background: 'rgba(255,255,255,0.01)' }}>
                      <span className="text-[10px] text-white/20 uppercase tracking-wider">Тема</span>
                      <span className="text-[10px] text-white/20 uppercase tracking-wider text-center">Ответы</span>
                      <span className="text-[10px] text-white/20 uppercase tracking-wider text-right">Последний пост</span>
                    </div>

                    {catTopics.slice(0, 5).map((topic, i) => (
                      <div key={topic.id}>
                        <div className="h-px bg-white/4" />
                        <Link
                          href={`/forum/${topic.id}`}
                          className="grid grid-cols-1 sm:grid-cols-[1fr_100px_140px] gap-2 sm:gap-4 px-5 py-3 hover:bg-white/4 transition-colors group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full flex-none" style={{ background: topic.replies_count > 0 ? '#00C896' : '#444' }} />
                            <div className="min-w-0">
                              <p className="text-white/85 text-sm font-semibold group-hover:text-white transition-colors truncate">
                                {topic.title}
                              </p>
                              <p className="text-white/30 text-xs mt-0.5">
                                {topic.user_email?.split('@')[0]}
                              </p>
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
                    ))}

                    {catTopics.length > 5 && (
                      <>
                        <div className="h-px bg-white/4" />
                        <div className="px-5 py-2.5">
                          <Link
                            href={`/forum/category/${encodeURIComponent(cat)}`}
                            className="text-xs text-white/30 hover:text-white/60 transition-colors"
                          >
                            Ещё {catTopics.length - 5} тем в разделе →
                          </Link>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {catTopics.length === 0 && (
                  <div className="px-5 py-3 border-t border-white/5">
                    <p className="text-xs text-white/20">Тем пока нет — будьте первым</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Статистика */}
        <div className="flex items-center gap-6 mt-4 px-1">
          <p className="text-xs text-white/20">Тем: <span className="text-white/35">{topics.length}</span></p>
          <p className="text-xs text-white/20">Сообщений: <span className="text-white/35">{topics.reduce((s, t) => s + (t.replies_count ?? 0), 0) + topics.length}</span></p>
        </div>
      </div>
    </div>
  )
}
