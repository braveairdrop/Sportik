'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

const CATEGORIES = [
  'Спорт', 'Творчество', 'Обучение', 'Логопедия', 'Психология',
  'Музыка', 'Танцы', 'Программирование', 'Иностранные языки', 'Прочее',
]

export default function NewServicePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [orgs, setOrgs] = useState<any[]>([])
  const [form, setForm] = useState({
    org_id: '',
    title: '',
    category: CATEGORIES[0],
    description: '',
    age_from: '',
    age_to: '',
    price: '',
    phone: '',
    email: '',
    website: '',
  })

  useEffect(() => {
    const fetchOrgs = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/auth/login'); return }
      const { data } = await supabase.from('organizations').select('id, name').eq('user_id', user.id)
      setOrgs(data ?? [])
      if (data && data.length > 0) setForm(f => ({ ...f, org_id: data[0].id }))
    }
    fetchOrgs()
  }, [])

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.org_id) { setError('Выберите организацию'); return }
    setLoading(true)
    setError('')
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/auth/login'); return }

    const { error } = await supabase.from('services').insert({
      user_id: user.id,
      org_id: form.org_id,
      title: form.title,
      category: form.category,
      description: form.description || null,
      age_from: form.age_from ? parseInt(form.age_from) : null,
      age_to: form.age_to ? parseInt(form.age_to) : null,
      price: form.price || null,
      phone: form.phone || null,
      email: form.email || null,
      website: form.website || null,
    })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  const fieldClass = "w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/25 transition-colors"

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">
          ← Личный кабинет
        </Link>

        <h1 className="text-2xl font-black text-white mb-1">Добавить услугу</h1>
        <p className="text-white/35 text-sm mb-8">Услуга будет привязана к вашей организации</p>

        {orgs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center">
            <p className="text-white/40 text-sm mb-3">Сначала создайте организацию</p>
            <Link
              href="/dashboard/organization/new"
              className="inline-block px-5 py-2.5 rounded-xl font-bold text-sm text-black"
              style={{ background: '#FFD700' }}
            >
              Создать организацию
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Организация *</label>
              <select value={form.org_id} onChange={set('org_id')} className={fieldClass}>
                {orgs.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Название услуги *</label>
              <input value={form.title} onChange={set('title')} required placeholder="Футбол для детей 5–10 лет" className={fieldClass} />
            </div>

            <div>
              <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Категория *</label>
              <select value={form.category} onChange={set('category')} className={fieldClass}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Описание</label>
              <textarea
                value={form.description}
                onChange={set('description')}
                rows={3}
                placeholder="Чем занимаетесь, расписание, особенности..."
                className={`${fieldClass} resize-none`}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Возраст от</label>
                <input type="number" min={0} max={18} value={form.age_from} onChange={set('age_from')} placeholder="3" className={fieldClass} />
              </div>
              <div>
                <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Возраст до</label>
                <input type="number" min={0} max={18} value={form.age_to} onChange={set('age_to')} placeholder="12" className={fieldClass} />
              </div>
              <div>
                <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Стоимость</label>
                <input value={form.price} onChange={set('price')} placeholder="от 3 000 ₽" className={fieldClass} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Телефон</label>
                <input value={form.phone} onChange={set('phone')} placeholder="" className={fieldClass} />
              </div>
              <div>
                <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Email</label>
                <input type="email" value={form.email} onChange={set('email')} placeholder="info@studio.ru" className={fieldClass} />
              </div>
            </div>

            <div>
              <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Сайт</label>
              <input value={form.website} onChange={set('website')} placeholder="https://studio.ru" className={fieldClass} />
            </div>

            {error && (
              <div className="rounded-xl px-4 py-3 text-sm text-red-400" style={{ background: 'rgba(255,60,60,0.08)' }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-bold text-sm text-black transition-opacity hover:opacity-90 disabled:opacity-50"
              style={{ background: '#FFD700' }}
            >
              {loading ? 'Сохранение...' : 'Добавить услугу'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
