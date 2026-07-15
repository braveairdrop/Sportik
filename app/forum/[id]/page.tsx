import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import ForumReplyForm from '@/components/ForumReplyForm'
import DeleteForumItemButton from '@/components/DeleteForumItemButton'

const categoryColor: Record<string, string> = {
  'Спорт': '#FF6B35',
  'Творчество': '#E040FB',
  'Обучение': '#00B4D8',
  'Советы': '#00C896',
  'Вопросы': '#FFD93D',
  'Общее': '#78909C',
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('ru', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

function PostBody({ text }: { text: string }) {
  const parts = text.split(/(\[img\][\s\S]*?\[\/img\])/g)
  return (
    <div className="text-white/75 text-sm leading-relaxed">
      {parts.map((part, i) => {
        const match = part.match(/\[img\]([\s\S]*?)\[\/img\]/)
        if (match) {
          return (
            <img
              key={i}
              src={match[1].trim()}
              alt="изображение"
              className="max-w-full rounded-xl mt-2 mb-1 max-h-96 object-contain block"
              loading="lazy"
            />
          )
        }
        return <span key={i} style={{ whiteSpace: 'pre-wrap' }}>{part}</span>
      })}
    </div>
  )
}

function UserCard({ email, createdAt, isOp = false }: { email: string; createdAt: string; isOp?: boolean }) {
  const name = email?.split('@')[0] ?? 'Аноним'
  const initial = name[0]?.toUpperCase() ?? '?'
  const joinDate = new Date(createdAt).toLocaleDateString('ru', { month: 'long', year: 'numeric' })

  return (
    <div className="w-36 flex-none flex flex-col items-center text-center py-4 px-2">
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black text-black mb-2"
        style={{ background: isOp ? '#FFD700' : 'rgba(255,255,255,0.1)' }}
      >
        <span style={{ color: isOp ? '#000' : '#fff' }}>{initial}</span>
      </div>
      <p className="text-white/80 text-xs font-bold truncate w-full">{name}</p>
      {isOp && <span className="text-[10px] text-yellow-400/70 font-semibold mt-0.5">Автор</span>}
      <p className="text-white/20 text-[10px] mt-1">с {joinDate}</p>
    </div>
  )
}

export default async function ForumTopicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const isAdmin = user?.email === process.env.ADMIN_EMAIL

  const [{ data: topic }, { data: replies }] = await Promise.all([
    supabase.from('forum_topics').select('*').eq('id', id).single(),
    supabase.from('forum_replies').select('*').eq('topic_id', id).order('created_at', { ascending: true }),
  ])

  if (!topic) notFound()

  const color = categoryColor[topic.category] ?? '#78909C'
  const allPosts = [
    { ...topic, isOp: true, body: topic.body },
    ...(replies ?? []).map(r => ({ ...r, isOp: false })),
  ]

  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-16">

        {/* Навигация */}
        <div className="flex items-center gap-2 text-xs text-white/30 mb-5">
          <Link href="/forum" className="hover:text-white/60 transition-colors">Форум</Link>
          <span>/</span>
          <span style={{ color }}>{topic.category}</span>
          <span>/</span>
          <span className="text-white/50 truncate max-w-xs">{topic.title}</span>
        </div>

        {/* Заголовок темы */}
        <div className="rounded-t-xl border border-white/8 px-5 py-4 flex items-start justify-between gap-4" style={{ background: 'rgba(255,255,255,0.04)' }}>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold" style={{ background: color + '25', color }}>
                {topic.category}
              </span>
            </div>
            <h1 className="text-lg font-black text-white leading-snug">{topic.title}</h1>
          </div>
          {(user?.id === topic.user_id || isAdmin) && (
            <DeleteForumItemButton id={topic.id} type="topic" redirectTo="/forum" />
          )}
        </div>

        {/* Посты */}
        <div className="border-x border-white/8">
          {allPosts.map((post, i) => (
            <div key={post.id}>
              <div className="h-px bg-white/5" />
              <div className="flex" style={{ background: i % 2 === 0 ? 'rgba(255,255,255,0.015)' : 'transparent' }}>

                {/* Карточка пользователя */}
                <div className="border-r border-white/6">
                  <UserCard
                    email={post.user_email ?? ''}
                    createdAt={post.created_at}
                    isOp={post.isOp}
                  />
                </div>

                {/* Сообщение */}
                <div className="flex-1 min-w-0 px-5 py-4">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-xs text-white/25">#{i + 1} · {formatDate(post.created_at)}</span>
                    {!post.isOp && (user?.id === post.user_id || isAdmin) && (
                      <DeleteForumItemButton id={post.id} type="reply" />
                    )}
                  </div>
                  <PostBody text={post.body} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Подвал темы */}
        <div className="rounded-b-xl border border-t-0 border-white/8 px-5 py-3 flex items-center justify-between" style={{ background: 'rgba(255,255,255,0.02)' }}>
          <p className="text-xs text-white/25">{allPosts.length} {allPosts.length === 1 ? 'сообщение' : allPosts.length < 5 ? 'сообщения' : 'сообщений'}</p>
          <Link href="/forum" className="text-xs text-white/30 hover:text-white/60 transition-colors">← К списку тем</Link>
        </div>

        {/* Форма ответа */}
        <div className="mt-6">
          {user ? (
            <ForumReplyForm topicId={topic.id} userEmail={user.email ?? ''} />
          ) : (
            <div className="rounded-xl border border-dashed border-white/10 p-6 text-center">
              <p className="text-white/30 text-sm mb-3">Войдите чтобы ответить в теме</p>
              <Link href="/auth/login" className="px-4 py-2 rounded-lg text-sm border border-white/15 text-white/50 hover:text-white hover:border-white/30 transition-all">
                Войти
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
