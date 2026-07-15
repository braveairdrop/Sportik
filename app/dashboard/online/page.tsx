'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

type Training = {
  id: string
  title: string
  sport_type: string
  level: string
  format: string
  price: number | null
  currency: string
  is_active: boolean
  created_at: string
}

const SPORT_TYPES = [
  'Футбол', 'Бокс', 'ММА', 'Фитнес', 'Йога', 'Бег',
  'Плавание', 'Велоспорт', 'Баскетбол', 'Волейбол', 'Теннис', 'Другое',
]

const CURRENCIES = ['USD', 'EUR', 'GBP', 'RUB', 'KZT', 'UAH', 'BYN', 'CNY', 'TRY']

const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$', EUR: '€', GBP: '£', RUB: '₽', KZT: '₸',
  UAH: '₴', BYN: 'Br', CNY: '¥', TRY: '₺',
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 14px', borderRadius: 10,
  border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)',
  color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box',
}

type Form = {
  title: string
  description: string
  sport_type: string
  level: string
  format: string
  duration: string
  max_participants: string
  price: string
  price_negotiable: boolean
  currency: string
  schedule: string
  platform: string
}

const EMPTY_FORM: Form = {
  title: '', description: '', sport_type: 'Фитнес', level: 'any',
  format: 'individual', duration: '', max_participants: '',
  price: '', price_negotiable: false, currency: 'USD',
  schedule: '', platform: '',
}

export default function DashboardOnlinePage() {
  const router = useRouter()
  const [userId, setUserId] = useState('')
  const [trainings, setTrainings] = useState<Training[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<Form>(EMPTY_FORM)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { router.push('/auth/login'); return }
      const uid = data.user.id
      setUserId(uid)
      const { data: rows } = await supabase
        .from('online_trainings')
        .select('id, title, sport_type, level, format, price, currency, is_active, created_at')
        .eq('user_id', uid)
        .order('created_at', { ascending: false })
      setTrainings(rows ?? [])
      setLoading(false)
    })
  }, [router])

  function setF(field: keyof Form, value: string | boolean) {
    setForm(f => ({ ...f, [field]: value }))
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  async function handleCreate() {
    if (!form.title.trim() || !form.sport_type) { setError('Заполните название и вид спорта'); return }
    setSaving(true)
    setError('')
    const supabase = createClient()

    let image_url: string | null = null
    if (imageFile) {
      const ext = imageFile.name.split('.').pop()
      const path = `online/${userId}/${Date.now()}.${ext}`
      const { error: upErr } = await supabase.storage.from('products').upload(path, imageFile, { upsert: true })
      if (!upErr) {
        const { data: { publicUrl } } = supabase.storage.from('products').getPublicUrl(path)
        image_url = publicUrl
      }
    }

    const { data: inserted, error: dbErr } = await supabase.from('online_trainings').insert({
      user_id: userId,
      title: form.title.trim(),
      description: form.description.trim() || null,
      sport_type: form.sport_type,
      level: form.level,
      format: form.format,
      duration: form.duration ? parseInt(form.duration) : null,
      max_participants: form.max_participants ? parseInt(form.max_participants) : null,
      price: form.price ? parseFloat(form.price) : null,
      price_negotiable: form.price_negotiable,
      currency: form.currency,
      schedule: form.schedule.trim() || null,
      platform: form.platform.trim() || null,
      image_url,
    }).select('id, title, sport_type, level, format, price, currency, is_active, created_at').single()

    if (dbErr) {
      setError(`Ошибка: ${dbErr.message}`)
      setSaving(false)
      return
    }

    setTrainings(prev => [inserted, ...prev])
    setForm(EMPTY_FORM)
    setImageFile(null)
    setImagePreview('')
    setShowForm(false)
    setSaving(false)
  }

  async function toggleActive(id: string, current: boolean) {
    const supabase = createClient()
    await supabase.from('online_trainings').update({ is_active: !current }).eq('id', id)
    setTrainings(prev => prev.map(t => t.id === id ? { ...t, is_active: !current } : t))
  }

  async function handleDelete(id: string) {
    const supabase = createClient()
    await supabase.from('online_trainings').delete().eq('id', id)
    setTrainings(prev => prev.filter(t => t.id !== id))
    setConfirmDelete(null)
  }

  const formatPrice = (t: Training) => {
    if (!t.price) return 'Бесплатно'
    const sym = CURRENCY_SYMBOLS[t.currency] ?? t.currency
    return `${sym}${new Intl.NumberFormat('en').format(t.price)}`
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-16">

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-white/30 hover:text-white/60 text-sm transition-colors">← Кабинет</Link>
            <span className="text-white/15">/</span>
            <h1 className="text-white font-black text-xl">Онлайн-тренировки</h1>
          </div>
          <button onClick={() => { setShowForm(f => !f); setError('') }}
            className="px-4 py-2 rounded-xl text-sm font-bold text-black hover:opacity-90"
            style={{ background: '#FFD700' }}>
            {showForm ? 'Отмена' : '+ Добавить'}
          </button>
        </div>

        {/* Форма создания */}
        {showForm && (
          <div className="rounded-2xl border border-white/10 p-6 mb-8 space-y-4"
            style={{ background: 'rgba(255,255,255,0.02)' }}>
            <h2 className="text-white font-bold text-sm">Новая тренировка</h2>

            <div>
              <label className="text-white/35 text-xs mb-1.5 block">Название *</label>
              <input value={form.title} onChange={e => setF('title', e.target.value)}
                placeholder="Индивидуальный бокс онлайн" style={inputStyle} />
            </div>

            <div>
              <label className="text-white/35 text-xs mb-1.5 block">Описание</label>
              <textarea value={form.description} onChange={e => setF('description', e.target.value)}
                rows={3} placeholder="Расскажите о тренировке, чему научитесь, что нужно подготовить..."
                style={{ ...inputStyle, resize: 'vertical' as const }} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Вид спорта *</label>
                <select value={form.sport_type} onChange={e => setF('sport_type', e.target.value)} style={inputStyle}>
                  {SPORT_TYPES.map(s => <option key={s} value={s} style={{ background: '#1a1a1e' }}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Уровень</label>
                <select value={form.level} onChange={e => setF('level', e.target.value)} style={inputStyle}>
                  <option value="any" style={{ background: '#1a1a1e' }}>Любой уровень</option>
                  <option value="beginner" style={{ background: '#1a1a1e' }}>Новичок</option>
                  <option value="intermediate" style={{ background: '#1a1a1e' }}>Средний</option>
                  <option value="advanced" style={{ background: '#1a1a1e' }}>Продвинутый</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Формат</label>
                <select value={form.format} onChange={e => setF('format', e.target.value)} style={inputStyle}>
                  <option value="individual" style={{ background: '#1a1a1e' }}>Индивидуально</option>
                  <option value="group" style={{ background: '#1a1a1e' }}>Группа</option>
                </select>
              </div>
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Длительность (мин.)</label>
                <input value={form.duration} onChange={e => setF('duration', e.target.value)}
                  type="number" min="15" placeholder="60" style={inputStyle} />
              </div>
            </div>

            {form.format === 'group' && (
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Макс. участников</label>
                <input value={form.max_participants} onChange={e => setF('max_participants', e.target.value)}
                  type="number" min="2" placeholder="10" style={inputStyle} />
              </div>
            )}

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="text-white/35 text-xs mb-1.5 block">Цена за занятие</label>
                <input value={form.price} onChange={e => setF('price', e.target.value)}
                  type="number" min="0" placeholder="0 = бесплатно" style={inputStyle} />
              </div>
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Валюта</label>
                <select value={form.currency} onChange={e => setF('currency', e.target.value)} style={inputStyle}>
                  {CURRENCIES.map(c => <option key={c} value={c} style={{ background: '#1a1a1e' }}>{c}</option>)}
                </select>
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.price_negotiable}
                onChange={e => setF('price_negotiable', e.target.checked)}
                className="rounded" />
              <span className="text-white/50 text-sm">Цена договорная</span>
            </label>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Расписание</label>
                <input value={form.schedule} onChange={e => setF('schedule', e.target.value)}
                  placeholder="пн/ср/пт 19:00 UTC+3" style={inputStyle} />
              </div>
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Платформа</label>
                <input value={form.platform} onChange={e => setF('platform', e.target.value)}
                  placeholder="Zoom, Telegram..." style={inputStyle} />
              </div>
            </div>

            {/* Фото */}
            <div>
              <label className="text-white/35 text-xs mb-1.5 block">Фото (необязательно)</label>
              {imagePreview && (
                <div className="mb-3 rounded-xl overflow-hidden h-40 relative">
                  <img src={imagePreview} alt="preview" className="w-full h-full object-cover" />
                  <button onClick={() => { setImageFile(null); setImagePreview('') }}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white text-xs flex items-center justify-center hover:bg-black/80">
                    ✕
                  </button>
                </div>
              )}
              <label className="flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-white/15 text-white/35 text-sm cursor-pointer hover:border-white/30 hover:text-white/55 transition-all">
                📷 Загрузить фото
                <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
              </label>
            </div>

            {error && (
              <p className="text-red-400 text-sm">{error}</p>
            )}

            <button onClick={handleCreate} disabled={saving}
              className="w-full py-3 rounded-xl font-bold text-sm text-black hover:opacity-90 disabled:opacity-50 transition-all"
              style={{ background: '#FFD700' }}>
              {saving ? 'Сохраняем...' : 'Опубликовать тренировку'}
            </button>
          </div>
        )}

        {/* Список */}
        {loading ? (
          <p className="text-white/25 text-sm py-10 text-center">Загрузка...</p>
        ) : trainings.length === 0 ? (
          <div className="text-center py-16 text-white/25">
            <p className="text-4xl mb-3">🎽</p>
            <p className="text-sm">У вас пока нет тренировок</p>
          </div>
        ) : (
          <div className="space-y-3">
            {trainings.map(t => (
              <div key={t.id} className="rounded-xl border border-white/8 px-4 py-3 flex items-center gap-3"
                style={{ background: 'rgba(255,255,255,0.02)' }}>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm truncate">{t.title}</p>
                  <p className="text-white/30 text-xs mt-0.5">
                    {t.sport_type} · {t.format === 'individual' ? 'Индивид.' : 'Группа'} · {formatPrice(t)}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button onClick={() => toggleActive(t.id, t.is_active)}
                    className="text-xs px-2 py-1 rounded-lg border transition-all"
                    style={{
                      borderColor: t.is_active ? 'rgba(0,200,150,0.3)' : 'rgba(255,255,255,0.1)',
                      color: t.is_active ? '#00C896' : 'rgba(255,255,255,0.3)',
                      background: t.is_active ? 'rgba(0,200,150,0.08)' : 'transparent',
                    }}>
                    {t.is_active ? 'Активно' : 'Скрыто'}
                  </button>
                  {confirmDelete === t.id ? (
                    <span className="flex items-center gap-1 text-xs">
                      <span className="text-white/40">Удалить?</span>
                      <button onClick={() => handleDelete(t.id)} className="text-red-400 hover:text-red-300 font-semibold">Да</button>
                      <span className="text-white/20">/</span>
                      <button onClick={() => setConfirmDelete(null)} className="text-white/40 hover:text-white/60">Нет</button>
                    </span>
                  ) : (
                    <button onClick={() => setConfirmDelete(t.id)}
                      className="text-white/20 hover:text-red-400 transition-colors text-sm w-7 h-7 flex items-center justify-center rounded-lg hover:bg-red-400/10">
                      ✕
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
