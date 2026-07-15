'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Logo from '@/components/Logo'
import { createClient } from '@/lib/supabase/client'

type OrgBasic = {
  id: string
  name: string
  phone: string | null
  city: string
  services: { title: string; category: string }[]
}

const INTERESTS = ['Рисование', 'Музыка', 'Конструкторы/LEGO', 'Подвижные игры', 'Чтение', 'Компьютеры/технологии', 'Природа/животные', 'Готовка', 'Танцы', 'Математика/логика', 'Кино/мультики', 'Коллекционирование']
const GOALS = ['Дисциплину', 'Уверенность в себе', 'Социализацию', 'Творческое мышление', 'Физическое здоровье', 'Концентрацию', 'Координацию', 'Усидчивость', 'Лидерство', 'Стрессоустойчивость']
const HEALTH = ['Нет особенностей', 'Плоскостопие', 'Нарушение осанки', 'Проблемы со зрением', 'Гиперактивность (СДВГ)', 'Аллергия', 'Ограничения кардио', 'Избыточный вес', 'Повышенная тревожность']

type Result = {
  profile_summary: string
  recommendations: { activity: string; emoji: string; match: number; why: string; develops: string[]; age_tip: string; where_to_start: string }[]
  avoid: { activity: string; reason: string }[]
  parent_note: string
  discovery_tip: string
}

function Toggle({ label, selected, onToggle }: { label: string; selected: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="px-3 py-2 rounded-xl text-xs font-semibold transition-all border"
      style={selected
        ? { background: '#FFD700', color: '#000', borderColor: '#FFD700' }
        : { background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.45)', borderColor: 'rgba(255,255,255,0.1)' }
      }
    >
      {label}
    </button>
  )
}

function Radio({ label, value, current, onChange }: { label: string; value: string; current: string; onChange: (v: string) => void }) {
  const sel = current === value
  return (
    <button
      type="button"
      onClick={() => onChange(value)}
      className="px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border"
      style={sel
        ? { background: '#FFD70015', color: '#FFD700', borderColor: '#FFD70060' }
        : { background: 'rgba(255,255,255,0.03)', color: 'rgba(255,255,255,0.4)', borderColor: 'rgba(255,255,255,0.08)' }
      }
    >
      {label}
    </button>
  )
}

export default function PodborkaPage() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<Result | null>(null)
  const [error, setError] = useState('')

  const [orgs, setOrgs] = useState<OrgBasic[]>([])

  useEffect(() => {
    createClient()
      .from('organizations')
      .select('id, name, phone, city, services(title, category)')
      .then(({ data }) => setOrgs((data as any) ?? []))
  }, [])

  const matchOrgs = (activity: string) => {
    const q = activity.toLowerCase()
    return orgs.filter(o =>
      o.services.some(s =>
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        q.includes(s.category.toLowerCase())
      )
    ).slice(0, 3)
  }

  const [form, setForm] = useState({
    name: '', age: '8', gender: 'мальчик',
    build: 'среднее', energy: 'активный', lovesMoving: 'да',
    character: 'экстроверт', teamwork: 'да', failureReaction: 'воспринимает нормально',
    interests: [] as string[], goals: [] as string[], health: [] as string[],
    frequency: '2–3 раза в неделю', format: 'всё равно',
    tried: '', wishes: '',
  })

  const set = (k: keyof typeof form) => (v: any) => setForm(f => ({ ...f, [k]: v }))
  const toggleArr = (k: 'interests' | 'goals' | 'health', v: string) =>
    setForm(f => ({ ...f, [k]: f[k].includes(v) ? f[k].filter(x => x !== v) : [...f[k], v] }))

  const handleSubmit = async () => {
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const res = await fetch('/api/recommend', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setResult(data)
      setTimeout(() => document.getElementById('result')?.scrollIntoView({ behavior: 'smooth' }), 100)
    } catch (e: any) {
      setError(e.message || 'Произошла ошибка')
    } finally {
      setLoading(false)
    }
  }

  const fieldClass = "w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/25 transition-colors"
  const sectionTitle = (n: number, t: string) => (
    <div className="flex items-center gap-3 mb-5">
      <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black" style={{ background: '#FFD700', color: '#000' }}>{n}</span>
      <h2 className="text-white font-bold text-lg">{t}</h2>
    </div>
  )

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        <Link href="/" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">← Главная</Link>

        {/* Hero */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div>
              <h1 className="text-3xl font-black text-white">Подбор занятий для ребёнка</h1>
            </div>
          </div>
          <p className="text-white/45 text-base leading-relaxed">
            Расскажите о своём ребёнке — характер, интересы, физиология. ИИ проанализирует профиль и предложит занятия, которые подойдут именно ему.
          </p>
        </div>

        <div className="space-y-8">

          {/* Шаг 1: Основное */}
          <div className="rounded-2xl border border-white/8 p-6" style={{ background: 'rgba(255,255,255,0.02)' }}>
            {sectionTitle(1, 'Основная информация')}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-white/35 uppercase tracking-wider mb-1.5">Имя (необязательно)</label>
                  <input value={form.name} onChange={e => set('name')(e.target.value)} placeholder="Миша" className={fieldClass} />
                </div>
                <div>
                  <label className="block text-xs text-white/35 uppercase tracking-wider mb-1.5">Возраст</label>
                  <select value={form.age} onChange={e => set('age')(e.target.value)} className={fieldClass}
                    style={{ background: '#1a1a1e', color: '#fff' }}>
                    {Array.from({ length: 15 }, (_, i) => i + 3).map(a => (
                      <option key={a} value={a} style={{ background: '#1a1a1e', color: '#fff' }}>{a} лет</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/35 uppercase tracking-wider mb-2">Пол</label>
                <div className="flex gap-2">
                  {['мальчик', 'девочка'].map(v => <Radio key={v} label={v === 'мальчик' ? '👦 Мальчик' : '👧 Девочка'} value={v} current={form.gender} onChange={set('gender')} />)}
                </div>
              </div>
            </div>
          </div>

          {/* Шаг 2: Физиология */}
          <div className="rounded-2xl border border-white/8 p-6" style={{ background: 'rgba(255,255,255,0.02)' }}>
            {sectionTitle(2, 'Физические особенности')}
            <div className="space-y-5">
              <div>
                <label className="block text-xs text-white/35 uppercase tracking-wider mb-2">Телосложение</label>
                <div className="flex flex-wrap gap-2">
                  {['стройное', 'среднее', 'крепкое', 'полноватое'].map(v => <Radio key={v} label={v} value={v} current={form.build} onChange={set('build')} />)}
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/35 uppercase tracking-wider mb-2">Уровень энергии</label>
                <div className="flex flex-wrap gap-2">
                  {[['тихий', '🌙 Тихий, спокойный'], ['активный', '⚡ Активный'], ['очень активный', '🔥 Очень активный, неугомонный']].map(([v, l]) =>
                    <Radio key={v} label={l} value={v} current={form.energy} onChange={set('energy')} />
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/35 uppercase tracking-wider mb-2">Любит ли физически двигаться?</label>
                <div className="flex gap-2">
                  {[['да', '✅ Да, обожает'], ['иногда', '🤷 Иногда'], ['нет', '❌ Предпочитает сидеть']].map(([v, l]) =>
                    <Radio key={v} label={l} value={v} current={form.lovesMoving} onChange={set('lovesMoving')} />
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/35 uppercase tracking-wider mb-2">Особенности здоровья</label>
                <div className="flex flex-wrap gap-2">
                  {HEALTH.map(h => <Toggle key={h} label={h} selected={form.health.includes(h)} onToggle={() => toggleArr('health', h)} />)}
                </div>
              </div>
            </div>
          </div>

          {/* Шаг 3: Характер */}
          <div className="rounded-2xl border border-white/8 p-6" style={{ background: 'rgba(255,255,255,0.02)' }}>
            {sectionTitle(3, 'Характер и личность')}
            <div className="space-y-5">
              <div>
                <label className="block text-xs text-white/35 uppercase tracking-wider mb-2">Тип характера</label>
                <div className="flex flex-wrap gap-2">
                  {[['интроверт', '🤫 Интроверт — сам по себе'], ['экстроверт', '🎉 Экстраверт — любит людей'], ['смешанный', '⚖️ Смешанный']].map(([v, l]) =>
                    <Radio key={v} label={l} value={v} current={form.character} onChange={set('character')} />
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/35 uppercase tracking-wider mb-2">Любит работать в команде?</label>
                <div className="flex gap-2">
                  {[['да', '👥 Да'], ['нет', '🙋 Предпочитает один'], ['всё равно', '🤝 Всё равно']].map(([v, l]) =>
                    <Radio key={v} label={l} value={v} current={form.teamwork} onChange={set('teamwork')} />
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/35 uppercase tracking-wider mb-2">Как реагирует на неудачи?</label>
                <div className="flex flex-wrap gap-2">
                  {[['расстраивается', '😢 Сильно расстраивается'], ['воспринимает нормально', '😊 Воспринимает нормально'], ['упрямо продолжает', '💪 Только злее становится']].map(([v, l]) =>
                    <Radio key={v} label={l} value={v} current={form.failureReaction} onChange={set('failureReaction')} />
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/35 uppercase tracking-wider mb-2">Увлечения и интересы</label>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map(h => <Toggle key={h} label={h} selected={form.interests.includes(h)} onToggle={() => toggleArr('interests', h)} />)}
                </div>
              </div>
            </div>
          </div>

          {/* Шаг 4: Цели */}
          <div className="rounded-2xl border border-white/8 p-6" style={{ background: 'rgba(255,255,255,0.02)' }}>
            {sectionTitle(4, 'Ваши цели')}
            <div className="space-y-5">
              <div>
                <label className="block text-xs text-white/35 uppercase tracking-wider mb-2">Что хотите развить у ребёнка?</label>
                <div className="flex flex-wrap gap-2">
                  {GOALS.map(g => <Toggle key={g} label={g} selected={form.goals.includes(g)} onToggle={() => toggleArr('goals', g)} />)}
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/35 uppercase tracking-wider mb-2">Как часто готовы ездить на занятия?</label>
                <div className="flex flex-wrap gap-2">
                  {['1–2 раза в неделю', '2–3 раза в неделю', '4–5 раз в неделю'].map(v =>
                    <Radio key={v} label={v} value={v} current={form.frequency} onChange={set('frequency')} />
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/35 uppercase tracking-wider mb-2">Предпочтительный формат</label>
                <div className="flex gap-2 flex-wrap">
                  {[['в группе', '👥 В группе'], ['индивидуально', '🙋 Индивидуально'], ['всё равно', '⚖️ Всё равно']].map(([v, l]) =>
                    <Radio key={v} label={l} value={v} current={form.format} onChange={set('format')} />
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/35 uppercase tracking-wider mb-1.5">Что пробовали — не понравилось?</label>
                <textarea value={form.tried} onChange={e => set('tried')(e.target.value)} rows={2} placeholder="Например: ходили на карате 3 месяца, бросил — скучно..." className={`${fieldClass} resize-none`} />
              </div>
              <div>
                <label className="block text-xs text-white/35 uppercase tracking-wider mb-1.5">Дополнительные пожелания</label>
                <textarea value={form.wishes} onChange={e => set('wishes')(e.target.value)} rows={2} placeholder="Хотим чтобы была возможность участвовать в соревнованиях..." className={`${fieldClass} resize-none`} />
              </div>
            </div>
          </div>

          {error && (
            <div className="rounded-xl px-4 py-3 text-sm text-red-400" style={{ background: 'rgba(255,60,60,0.08)' }}>
              {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-4 rounded-2xl font-black text-base text-black transition-all hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-3"
            style={{ background: loading ? 'rgba(255,215,0,0.5)' : '#FFD700' }}
          >
            {loading ? (
              <>
                <span className="inline-block w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                ИИ анализирует профиль...
              </>
            ) : 'Подобрать занятия'}
          </button>
        </div>

        {/* Результат */}
        {result && (
          <div id="result" className="mt-12 space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">✨</span>
              <h2 className="text-2xl font-black text-white">Рекомендации ИИ</h2>
            </div>

            {/* Профиль */}
            <div className="rounded-2xl border border-white/10 p-5" style={{ background: 'rgba(255,215,0,0.05)' }}>
              <p className="text-xs text-white/30 uppercase tracking-wider mb-2">Анализ профиля</p>
              <p className="text-white/70 text-sm leading-relaxed">{result.profile_summary}</p>
            </div>

            {/* Рекомендации */}
            <div className="space-y-4">
              {result.recommendations.map((r, i) => (
                <div key={i} className="rounded-2xl border border-white/10 p-6 relative overflow-hidden" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <div className="absolute top-4 right-4 flex items-center gap-1">
                    <div
                      className="px-3 py-1 rounded-full text-xs font-black"
                      style={{ background: r.match >= 85 ? '#00C896' : r.match >= 70 ? '#FFD700' : '#FF6B35', color: '#000' }}
                    >
                      {r.match}% совпадение
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mb-3 pr-28">
                    <span className="text-3xl">{r.emoji}</span>
                    <div>
                      <p className="text-xs text-white/25 uppercase tracking-wider mb-0.5">#{i + 1} рекомендация</p>
                      <h3 className="text-xl font-black text-white">{r.activity}</h3>
                    </div>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed mb-4">{r.why}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {r.develops.map((d, j) => (
                      <span key={j} className="text-xs px-2 py-1 rounded-lg" style={{ background: 'rgba(0,200,150,0.12)', color: '#00C896' }}>
                        + {d}
                      </span>
                    ))}
                  </div>
                  <div className="space-y-2 border-t border-white/5 pt-4">
                    <p className="text-xs text-white/35"><span className="text-white/50 font-semibold">Совет по возрасту:</span> {r.age_tip}</p>
                    <p className="text-xs text-white/35"><span className="text-white/50 font-semibold">С чего начать:</span> {r.where_to_start}</p>
                  </div>

                  {/* Организации из базы */}
                  {matchOrgs(r.activity).length > 0 && (
                    <div className="mt-4 border-t border-white/5 pt-4">
                      <p className="text-[10px] text-white/35 uppercase tracking-wider mb-2">Секции в базе</p>
                      <div className="space-y-2">
                        {matchOrgs(r.activity).map(org => (
                          <div key={org.id} className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 border border-white/6" style={{ background: 'rgba(255,255,255,0.03)' }}>
                            <div className="min-w-0">
                              <Link href={`/providers/${org.id}`} className="text-sm font-bold text-white hover:text-yellow-300 transition-colors truncate block">
                                {org.name}
                              </Link>
                              <p className="text-[11px] text-white/40">{org.city}</p>
                            </div>
                            {org.phone ? (
                              <a
                                href={`tel:${org.phone}`}
                                className="text-sm font-bold whitespace-nowrap hover:opacity-80 transition-opacity flex-none"
                                style={{ color: '#FFD700' }}
                              >
                                {org.phone}
                              </a>
                            ) : (
                              <Link href={`/providers/${org.id}`} className="text-xs text-white/30 hover:text-white/60 transition-colors flex-none">
                                Подробнее →
                              </Link>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Нестандартный совет */}
            {result.discovery_tip && (
              <div className="rounded-2xl border border-purple-400/20 p-5" style={{ background: 'rgba(167,139,250,0.07)' }}>
                <p className="text-xs text-purple-400/70 uppercase tracking-wider mb-2">💡 Неожиданная идея</p>
                <p className="text-white/65 text-sm leading-relaxed">{result.discovery_tip}</p>
              </div>
            )}

            {/* Что избегать */}
            {result.avoid?.length > 0 && (
              <div className="rounded-2xl border border-red-400/15 p-5" style={{ background: 'rgba(255,60,60,0.04)' }}>
                <p className="text-xs text-red-400/70 uppercase tracking-wider mb-3">Что пока не стоит</p>
                <div className="space-y-2">
                  {result.avoid.map((a, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-red-400/50 mt-0.5">✗</span>
                      <div>
                        <span className="text-sm font-semibold text-white/50">{a.activity} — </span>
                        <span className="text-sm text-white/35">{a.reason}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Совет родителям */}
            <div className="rounded-2xl border border-yellow-400/15 p-6" style={{ background: 'rgba(255,215,0,0.05)' }}>
              <p className="text-xs text-yellow-400/60 uppercase tracking-wider mb-2">Совет родителям</p>
              <p className="text-white/65 text-sm leading-relaxed">{result.parent_note}</p>
            </div>

            <button
              onClick={() => { setResult(null); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              className="w-full py-3 rounded-xl font-bold text-sm border border-white/10 text-white/40 hover:text-white hover:border-white/25 transition-all"
            >
              Заполнить заново
            </button>
          </div>
        )}
      </div>

      <footer className="border-t border-white/5 py-10 flex flex-col items-center gap-3">
        <Logo size="md" href="/" />
        <p className="text-white/20 text-xs tracking-[0.3em] uppercase">Платформа для умных родителей</p>
      </footer>
    </div>
  )
}
