'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import RichTextArea from '@/components/RichTextArea'

const CATEGORIES = ['Спорт', 'Творчество', 'Обучение', 'Советы', 'Вопросы', 'Общее']

export default function NewTopicPage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [category, setCategory] = useState('Общее')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !body.trim()) return
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/auth/login'); return }

    const { error: insertError } = await supabase.from('forum_topics').insert({
      title: title.trim(),
      body: body.trim(),
      category,
      user_id: user.id,
      user_email: user.email,
      replies_count: 0,
    })

    if (insertError) {
      setError(insertError.message)
      setLoading(false)
      return
    }

    const { data: created } = await supabase
      .from('forum_topics')
      .select('id')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    router.push(created?.id ? `/forum/${created.id}` : '/forum')
  }

  const fieldClass = "w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/25 transition-colors"

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        <Link href="/forum" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">
          ← Форум
        </Link>

        <h1 className="text-2xl font-black text-white mb-1">Новая тема</h1>
        <p className="text-white/30 text-sm mb-8">Задайте вопрос или начните обсуждение</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Категория</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all"
                  style={{
                    background: category === c ? 'rgba(255,215,0,0.15)' : 'rgba(255,255,255,0.04)',
                    borderColor: category === c ? 'rgba(255,215,0,0.4)' : 'rgba(255,255,255,0.08)',
                    color: category === c ? '#FFD700' : 'rgba(255,255,255,0.4)',
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Заголовок *</label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
              maxLength={150}
              placeholder="Краткое описание темы..."
              className={fieldClass}
            />
          </div>

          <div>
            <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Текст *</label>
            <RichTextArea
              value={body}
              onChange={setBody}
              placeholder="Опишите ситуацию, вопрос или идею подробнее..."
              rows={6}
            />
          </div>

          {error && (
            <div className="rounded-xl px-4 py-3 text-sm text-red-400" style={{ background: 'rgba(255,60,60,0.08)' }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !title.trim() || !body.trim()}
            className="w-full py-3 rounded-xl font-bold text-sm text-black transition-opacity hover:opacity-90 disabled:opacity-40"
            style={{ background: '#FFD700' }}
          >
            {loading ? 'Публикация...' : 'Опубликовать тему'}
          </button>
        </form>
      </div>
    </div>
  )
}
