import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import MarkReadButton from '@/components/MarkReadButton'
import DeleteFeedbackButton from '@/components/DeleteFeedbackButton'

const subjectColor: Record<string, string> = {
  'Вопрос': '#00B4D8',
  'Предложение': '#00C896',
  'Жалоба': '#FF6B35',
  'Сообщить об ошибке': '#E53935',
  'Сотрудничество': '#A78BFA',
  'Другое': '#78909C',
}

export default async function AdminFeedbackPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user || user.email !== process.env.ADMIN_EMAIL) redirect('/')

  const { data: messages } = await supabase
    .from('feedback')
    .select('*')
    .order('created_at', { ascending: false })

  const unread = messages?.filter(m => !m.is_read).length ?? 0

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-16">

        <div className="mb-8">
          <p className="text-white/25 text-xs tracking-[0.35em] uppercase mb-1">Модерация</p>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-black text-white">Обратная связь</h1>
            {unread > 0 && (
              <span className="px-2.5 py-1 rounded-full text-xs font-bold text-black" style={{ background: '#FFD700' }}>
                {unread} новых
              </span>
            )}
          </div>
        </div>

        {!messages?.length ? (
          <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center">
            <p className="text-white/25 text-sm">Сообщений пока нет</p>
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((msg: any) => {
              const color = subjectColor[msg.subject] ?? '#78909C'
              const date = new Date(msg.created_at).toLocaleDateString('ru', {
                day: 'numeric', month: 'long', year: 'numeric',
                hour: '2-digit', minute: '2-digit',
              })
              return (
                <div
                  key={msg.id}
                  className="rounded-2xl border p-5"
                  style={{
                    borderColor: msg.is_read ? 'rgba(255,255,255,0.06)' : 'rgba(255,215,0,0.2)',
                    background: msg.is_read ? 'rgba(255,255,255,0.02)' : 'rgba(255,215,0,0.04)',
                  }}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className="px-2.5 py-1 rounded-lg text-xs font-bold"
                        style={{ background: color + '20', color }}
                      >
                        {msg.subject}
                      </span>
                      {!msg.is_read && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold text-black" style={{ background: '#FFD700' }}>
                          Новое
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 flex-none">
                      {!msg.is_read && <MarkReadButton id={msg.id} />}
                      <DeleteFeedbackButton id={msg.id} />
                    </div>
                  </div>

                  <p className="text-white/75 text-sm leading-relaxed mb-4 whitespace-pre-wrap">{msg.message}</p>

                  <div className="flex items-center gap-4 flex-wrap pt-3 border-t border-white/5">
                    {msg.name && <span className="text-xs text-white/40">👤 {msg.name}</span>}
                    {msg.email && (
                      <a href={`mailto:${msg.email}`} className="text-xs text-white/40 hover:text-white transition-colors">
                        ✉️ {msg.email}
                      </a>
                    )}
                    <span className="text-xs text-white/20 ml-auto">{date}</span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
