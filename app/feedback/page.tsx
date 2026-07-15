'use client'

import { useState } from 'react'
import Link from 'next/link'
const SUBJECTS = ['Вопрос', 'Предложение', 'Жалоба', 'Сообщить об ошибке', 'Сотрудничество', 'Другое']

export default function FeedbackPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('Вопрос')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error ?? 'Ошибка отправки'); setLoading(false); return }
      setSent(true)
    } catch {
      setError('Ошибка сети, попробуйте ещё раз')
    }
    setLoading(false)
  }

  const fieldClass = "w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/25 transition-colors"

  if (sent) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-white font-black text-xl mb-2">Сообщение отправлено</h2>
          <p className="text-white/40 text-sm mb-6">Модератор рассмотрит ваше обращение в ближайшее время</p>
          <Link href="/" className="px-5 py-2.5 rounded-xl text-sm font-bold text-black hover:opacity-90 transition-opacity" style={{ background: '#FFD700' }}>
            На главную
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        <Link href="/" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">
          ← Главная
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-black text-white mb-1">Обратная связь</h1>
          <p className="text-white/30 text-sm">Напишите нам — мы читаем каждое сообщение</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Ваше имя</label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Иван"
                className={fieldClass}
              />
            </div>
            <div>
              <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Email для ответа</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="ivan@mail.ru"
                className={fieldClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Тема</label>
            <div className="flex flex-wrap gap-2">
              {SUBJECTS.map(s => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSubject(s)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all"
                  style={{
                    background: subject === s ? 'rgba(255,215,0,0.15)' : 'rgba(255,255,255,0.04)',
                    borderColor: subject === s ? 'rgba(255,215,0,0.4)' : 'rgba(255,255,255,0.08)',
                    color: subject === s ? '#FFD700' : 'rgba(255,255,255,0.4)',
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Сообщение *</label>
            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              required
              rows={6}
              placeholder="Опишите ваш вопрос или предложение подробнее..."
              className={`${fieldClass} resize-none`}
            />
          </div>

          {error && (
            <div className="rounded-xl px-4 py-3 text-sm text-red-400" style={{ background: 'rgba(255,60,60,0.08)' }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !message.trim()}
            className="w-full py-3 rounded-xl font-bold text-sm text-black transition-opacity hover:opacity-90 disabled:opacity-40"
            style={{ background: '#FFD700' }}
          >
            {loading ? 'Отправка...' : 'Отправить сообщение'}
          </button>
        </form>
      </div>
    </div>
  )
}
