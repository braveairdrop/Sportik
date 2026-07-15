'use client'

import Link from 'next/link'
import HeroSlider from '@/components/HeroSlider'
import Logo from '@/components/Logo'

const sections = [
  { title: 'Спорт', desc: 'Выбор секции, физическая подготовка, разбор видов спорта по возрасту и темпераменту ребёнка', href: '/sport', accent: '#FF6B35', bg: 'rgba(255,107,53,0.08)', border: 'rgba(255,107,53,0.2)', icon: '🏃' },
  { title: 'Творчество', desc: 'Музыка, рисование, лепка — как раскрыть потенциал и найти призвание', href: '/creative', accent: '#E040FB', bg: 'rgba(224,64,251,0.08)', border: 'rgba(224,64,251,0.2)', icon: '🎨' },
  { title: 'Обучение', desc: 'Интеллектуальное развитие, логика и подготовка к школе без давления', href: '/education', accent: '#00B4D8', bg: 'rgba(0,180,216,0.08)', border: 'rgba(0,180,216,0.2)', icon: '📚' },
  { title: 'Логопедия', desc: 'Упражнения для развития речи и советы специалистов', href: '/speech', accent: '#00C896', bg: 'rgba(0,200,150,0.08)', border: 'rgba(0,200,150,0.2)', icon: '🗣️' },
  { title: 'Советы', desc: 'Кризисы возраста, поведение и мотивация — практичная помощь родителям', href: '/advice', accent: '#A78BFA', bg: 'rgba(167,139,250,0.08)', border: 'rgba(167,139,250,0.2)', icon: '💡' },
]

const ages = [
  { label: '0–3', desc: 'Раннее развитие', color: '#FF6B35', href: '/razvitie-0-3' },
  { label: '3–6', desc: 'Дошкольный', color: '#E040FB', href: '/razvitie-3-6' },
  { label: '6–10', desc: 'Младшая школа', color: '#00B4D8', href: '/razvitie-6-10' },
  { label: '10–14', desc: 'Подростковый', color: '#00C896', href: '/razvitie-10-14' },
  { label: '14–17', desc: 'Старший', color: '#A78BFA', href: '/razvitie-14-17' },
]

export default function ParentsPage() {
  return (
    <div className="min-h-screen">
      <HeroSlider />

      {/* Кнопка назад */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-white/30 hover:text-white/70 transition-colors">
          ← Главная
        </Link>
      </div>

      {/* Возраст */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-4">
        <p className="text-white/25 text-xs tracking-[0.35em] uppercase mb-5">Возраст ребёнка</p>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {ages.map(age => age.href ? (
            <Link
              key={age.label}
              href={age.href}
              className="flex-none flex flex-col items-center gap-1 px-6 py-4 rounded-xl border hover:scale-105 transition-all"
              style={{ borderColor: age.color + '50', background: age.color + '15' }}
            >
              <span className="font-black text-2xl" style={{ color: age.color }}>{age.label}</span>
              <span className="text-xs text-white/50 whitespace-nowrap">{age.desc}</span>
            </Link>
          ) : (
            <div
              key={age.label}
              className="flex-none flex flex-col items-center gap-1 px-6 py-4 rounded-xl border opacity-50"
              style={{ borderColor: age.color + '25', background: age.color + '08' }}
            >
              <span className="font-black text-2xl" style={{ color: age.color }}>{age.label}</span>
              <span className="text-xs text-white/25 whitespace-nowrap">{age.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Разделы */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-16">
        <p className="text-white/25 text-xs tracking-[0.35em] uppercase mb-5">Разделы для родителей</p>

        <div className="grid grid-cols-12 gap-4">
          {/* Большая */}
          <Link
            href={sections[0].href}
            className="col-span-12 sm:col-span-7 rounded-2xl p-8 border transition-all hover:scale-[1.01] hover:border-opacity-60 relative overflow-hidden group"
            style={{ background: sections[0].bg, borderColor: sections[0].border, minHeight: 220 }}
          >
            <div className="absolute -bottom-8 -right-8 text-[120px] opacity-[0.07] select-none transition-transform duration-500 group-hover:scale-110 group-hover:opacity-[0.1]">
              {sections[0].icon}
            </div>
            <p className="text-xs font-bold tracking-[0.25em] uppercase mb-4" style={{ color: sections[0].accent + 'BB' }}>{sections[0].title}</p>
            <h3 className="text-2xl font-bold text-white mb-3 leading-snug max-w-xs">{sections[0].desc}</h3>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase mt-3" style={{ color: sections[0].accent }}>
              Перейти <span>→</span>
            </span>
          </Link>

          {/* Средняя */}
          <Link
            href={sections[1].href}
            className="col-span-12 sm:col-span-5 rounded-2xl p-7 border transition-all hover:scale-[1.02] relative overflow-hidden group"
            style={{ background: sections[1].bg, borderColor: sections[1].border }}
          >
            <div className="absolute -bottom-6 -right-6 text-[90px] opacity-[0.07] select-none transition-transform duration-500 group-hover:scale-110">
              {sections[1].icon}
            </div>
            <p className="text-xs font-bold tracking-[0.25em] uppercase mb-4" style={{ color: sections[1].accent + 'BB' }}>{sections[1].title}</p>
            <h3 className="text-lg font-bold text-white mb-3 leading-snug">{sections[1].desc}</h3>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase" style={{ color: sections[1].accent }}>
              Перейти <span>→</span>
            </span>
          </Link>

          {/* Три снизу */}
          {sections.slice(2).map(s => (
            <Link
              key={s.href}
              href={s.href}
              className="col-span-12 sm:col-span-4 rounded-2xl p-6 border transition-all hover:scale-[1.02] relative overflow-hidden group"
              style={{ background: s.bg, borderColor: s.border }}
            >
              <div className="absolute -bottom-4 -right-4 text-[70px] opacity-[0.07] select-none transition-transform duration-500 group-hover:scale-110">
                {s.icon}
              </div>
              <p className="text-xs font-bold tracking-[0.25em] uppercase mb-3" style={{ color: s.accent + 'BB' }}>{s.title}</p>
              <p className="text-sm text-white/50 mb-4 leading-relaxed">{s.desc}</p>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase" style={{ color: s.accent }}>
                Перейти <span>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ИИ-подборщик */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-6">
        <Link
          href="/podborka"
          className="block rounded-2xl border p-8 hover:border-opacity-60 transition-all group relative overflow-hidden"
          style={{ borderColor: 'rgba(167,139,250,0.3)', background: 'rgba(167,139,250,0.05)' }}
        >
          <div className="flex items-start gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] uppercase mb-2" style={{ color: '#A78BFA99' }}>ИИ-подборщик</p>
              <h3 className="text-2xl font-bold text-white mb-2">Не знаете, чем заняться ребёнку?</h3>
              <p className="text-white/40 text-sm max-w-lg leading-relaxed mb-4">
                Расскажите о ребёнке — возраст, характер, энергия, интересы. Искусственный интеллект проанализирует профиль и предложит занятия, которые подойдут именно ему.
              </p>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase" style={{ color: '#A78BFA' }}>
                Подобрать занятие →
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* Каталог */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <Link
          href="/providers"
          className="block rounded-2xl border border-white/10 p-8 hover:border-white/20 transition-all group relative overflow-hidden"
          style={{ background: 'rgba(255,215,0,0.04)' }}
        >
          <div className="absolute -bottom-10 -right-10 text-[160px] opacity-[0.04] select-none transition-transform duration-500 group-hover:scale-105">
            🗂
          </div>
          <p className="text-xs font-bold tracking-[0.25em] uppercase mb-3" style={{ color: '#FFD70099' }}>Каталог</p>
          <h3 className="text-2xl font-bold text-white mb-2">Найти специалиста в вашем городе</h3>
          <p className="text-white/40 text-sm max-w-lg leading-relaxed mb-4">
            Секции, студии, логопеды, репетиторы, психологи — единая база от организаций по всему миру. Каждый может добавить свои услуги бесплатно.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase" style={{ color: '#FFD700' }}>
            Открыть каталог →
          </span>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 flex flex-col items-center gap-3">
        <Logo size="md" href="/" />
        <p className="text-white/20 text-xs tracking-[0.3em] uppercase">Раздел для родителей</p>
      </footer>
    </div>
  )
}
