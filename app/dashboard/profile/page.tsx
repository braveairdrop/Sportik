'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

const ACTIVITY_TYPES = [
  'Тренер', 'Спортсмен', 'Организатор соревнований',
  'Спортивный клуб', 'Родитель', 'Любитель спорта', 'Другое',
]

type Profile = {
  display_name: string
  bio: string
  city: string
  country: string
  phone: string
  website: string
  activity_type: string
  sport_types: string
  instagram: string
  telegram: string
  vk: string
  twitter: string
}

const EMPTY: Profile = {
  display_name: '', bio: '', city: '', country: '',
  phone: '', website: '', activity_type: '', sport_types: '',
  instagram: '', telegram: '', vk: '', twitter: '',
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '11px 14px', borderRadius: 12,
  border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)',
  color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box',
}

export default function ProfilePage() {
  const router = useRouter()
  const [userId, setUserId] = useState('')
  const [email, setEmail] = useState('')
  const [joinedAt, setJoinedAt] = useState('')
  const [profile, setProfile] = useState<Profile>(EMPTY)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(true)
  const [nameError, setNameError] = useState(false)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { router.push('/auth/login'); return }
      setUserId(data.user.id)
      setEmail(data.user.email ?? '')
      setJoinedAt(data.user.created_at ?? '')

      const { data: p } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', data.user.id)
        .single()

      if (p) {
        setProfile({
          display_name: p.display_name ?? '',
          bio: p.bio ?? '',
          city: p.city ?? '',
          country: p.country ?? '',
          phone: p.phone ?? '',
          website: p.website ?? '',
          activity_type: p.activity_type ?? '',
          sport_types: p.sport_types ?? '',
          instagram: p.instagram ?? '',
          telegram: p.telegram ?? '',
          vk: p.vk ?? '',
          twitter: p.twitter ?? '',
        })
      }
      setLoading(false)
    })
  }, [router])

  async function handleSave() {
    if (!userId) return
    if (!profile.display_name.trim()) { setNameError(true); return }
    setNameError(false)
    setSaving(true)
    const supabase = createClient()
    await supabase.from('user_profiles').upsert({
      id: userId,
      ...profile,
      display_name: profile.display_name.trim(),
      bio: profile.bio.trim() || null,
      city: profile.city.trim() || null,
      phone: profile.phone.trim() || null,
      website: profile.website.trim() || null,
      activity_type: profile.activity_type || null,
      sport_types: profile.sport_types.trim() || null,
      instagram: profile.instagram.trim() || null,
      telegram: profile.telegram.trim() || null,
      vk: profile.vk.trim() || null,
      twitter: profile.twitter.trim() || null,
      updated_at: new Date().toISOString(),
    })
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  function set(field: keyof Profile, value: string) {
    setProfile(p => ({ ...p, [field]: value }))
  }

  const initial = (profile.display_name || email || '?')[0].toUpperCase()
  const joinedDate = joinedAt
    ? new Date(joinedAt).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
    : ''

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 pb-16">

        {/* Шапка */}
        <div className="flex items-center gap-3 mb-8">
          <Link href="/dashboard" className="text-white/30 hover:text-white/60 text-sm transition-colors">← Кабинет</Link>
          <span className="text-white/15">/</span>
          <h1 className="text-white font-black text-xl">Мой профиль</h1>
          {userId && (
            <Link href={`/profile/${userId}`} target="_blank"
              className="ml-auto text-xs text-white/30 hover:text-white/60 transition-colors flex items-center gap-1">
              Посмотреть публично ↗
            </Link>
          )}
        </div>

        {loading ? (
          <div className="flex items-center gap-3 text-white/30 text-sm py-12">
            <span className="inline-block w-4 h-4 rounded-full border-2 border-white/20 border-t-white/50 animate-spin" />
            Загрузка...
          </div>
        ) : (
          <div className="space-y-6">

            {/* Аватар-заглушка */}
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-black text-black flex-shrink-0"
                style={{ background: '#FFD700' }}>
                {initial}
              </div>
              <div>
                <p className="text-white/50 text-sm">{email}</p>
                {joinedDate && <p className="text-white/25 text-xs mt-1">На сайте с {joinedDate}</p>}
              </div>
            </div>

            {/* Основная информация */}
            <section className="rounded-2xl border border-white/8 p-5 space-y-4"
              style={{ background: 'rgba(255,255,255,0.02)' }}>
              <h2 className="text-white font-bold text-sm">Основная информация</h2>

              <div>
                <label className="text-xs mb-1.5 flex items-center gap-1"
                  style={{ color: nameError ? '#FF6B6B' : 'rgba(255,255,255,0.35)' }}>
                  Ник / Имя <span style={{ color: '#FF6B6B' }}>*</span>
                </label>
                <input
                  value={profile.display_name}
                  onChange={e => { set('display_name', e.target.value); if (nameError && e.target.value.trim()) setNameError(false) }}
                  placeholder="Ваш ник или имя"
                  style={{ ...inputStyle, borderColor: nameError ? 'rgba(255,107,107,0.5)' : 'rgba(255,255,255,0.1)' }}
                />
                {nameError && (
                  <p className="text-xs mt-1" style={{ color: '#FF6B6B' }}>
                    Ник обязателен — он отображается в чатах и объявлениях
                  </p>
                )}
              </div>

              <div>
                <label className="text-white/35 text-xs mb-1.5 block">О себе</label>
                <textarea value={profile.bio} onChange={e => set('bio', e.target.value)}
                  rows={3} placeholder="Тренер по боксу, 10 лет опыта. Работаю с детьми от 8 лет..."
                  style={{ ...inputStyle, resize: 'vertical' as const }} />
              </div>

              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Вид деятельности</label>
                <select value={profile.activity_type} onChange={e => set('activity_type', e.target.value)}
                  style={inputStyle}>
                  <option value="">— Выберите —</option>
                  {ACTIVITY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Виды спорта</label>
                <input value={profile.sport_types} onChange={e => set('sport_types', e.target.value)}
                  placeholder="Бокс, футбол, плавание..." style={inputStyle} />
              </div>
            </section>

            {/* Контакты */}
            <section className="rounded-2xl border border-white/8 p-5 space-y-4"
              style={{ background: 'rgba(255,255,255,0.02)' }}>
              <h2 className="text-white font-bold text-sm">Контакты и местоположение</h2>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-white/35 text-xs mb-1.5 block">Город</label>
                  <input value={profile.city} onChange={e => set('city', e.target.value)}
                    placeholder="" style={inputStyle} />
                </div>
                <div>
                  <label className="text-white/35 text-xs mb-1.5 block">Страна</label>
                  <input value={profile.country} onChange={e => set('country', e.target.value)}
                    placeholder="" style={inputStyle} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-white/35 text-xs mb-1.5 block">Телефон</label>
                  <input value={profile.phone} onChange={e => set('phone', e.target.value)}
                    placeholder="" style={inputStyle} />
                </div>
                <div>
                  <label className="text-white/35 text-xs mb-1.5 block">Сайт</label>
                  <input value={profile.website} onChange={e => set('website', e.target.value)}
                    placeholder="https://myclub.ru" style={inputStyle} />
                </div>
              </div>
            </section>

            {/* Соцсети */}
            <section className="rounded-2xl border border-white/8 p-5 space-y-4"
              style={{ background: 'rgba(255,255,255,0.02)' }}>
              <h2 className="text-white font-bold text-sm">Социальные сети</h2>
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-white/30 text-sm w-24 flex-shrink-0">Instagram</span>
                  <input value={profile.instagram} onChange={e => set('instagram', e.target.value)}
                    placeholder="@username" style={{ ...inputStyle, flex: 1 }} />
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/30 text-sm w-24 flex-shrink-0">Telegram</span>
                  <input value={profile.telegram} onChange={e => set('telegram', e.target.value)}
                    placeholder="@username" style={{ ...inputStyle, flex: 1 }} />
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/30 text-sm w-24 flex-shrink-0">ВКонтакте</span>
                  <input value={profile.vk} onChange={e => set('vk', e.target.value)}
                    placeholder="vk.com/mypage" style={{ ...inputStyle, flex: 1 }} />
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/30 text-sm w-24 flex-shrink-0">Twitter / X</span>
                  <input value={profile.twitter} onChange={e => set('twitter', e.target.value)}
                    placeholder="@username" style={{ ...inputStyle, flex: 1 }} />
                </div>
              </div>
            </section>

            {/* Сохранить */}
            <button onClick={handleSave} disabled={saving}
              className="w-full py-3.5 rounded-2xl font-black text-sm text-black hover:opacity-90 disabled:opacity-50 transition-all"
              style={{ background: saved ? '#00C896' : '#FFD700' }}>
              {saving ? 'Сохраняем...' : saved ? '✓ Сохранено!' : 'Сохранить профиль'}
            </button>

          </div>
        )}
      </div>
    </div>
  )
}
