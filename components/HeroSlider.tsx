'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    title: 'Футбол',
    subtitle: 'Командный дух, выносливость, дисциплина',
    desc: 'Один из лучших видов спорта для развития координации и социальных навыков. Подходит с 4–5 лет.',
    age: 'от 4 лет',
    href: '/sport',
    image: '/images/futbol-kids.jpg',
    color: '#FF6B35',
  },
  {
    title: 'Гимнастика',
    subtitle: 'Гибкость, грация, сила воли',
    desc: 'Развивает осанку, пластичность и характер. Идеально начинать с 3–4 лет — тело ещё очень гибкое.',
    age: 'от 3 лет',
    href: '/sport',
    image: '/images/gimnastika-kids.jpg',
    color: '#E040FB',
  },
  {
    title: 'Плавание',
    subtitle: 'Здоровый позвоночник, выносливость, безопасность',
    desc: 'Полезно для здоровья и может спасти жизнь. Рекомендуется как базовый навык для каждого ребёнка.',
    age: 'от 3 лет',
    href: '/sport',
    image: '/images/plavanie-kids.jpg',
    color: '#00B4D8',
  },
  {
    title: 'Рисование и живопись',
    subtitle: 'Творчество, внимание, эмоциональный интеллект',
    desc: 'Развивает мелкую моторику, концентрацию и способность выражать себя. Полезно в любом возрасте.',
    age: 'от 2 лет',
    href: '/creative',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1600&h=900&fit=crop&auto=format&q=80',
    color: '#FFD93D',
  },
  {
    title: 'Музыка',
    subtitle: 'Слух, память, математическое мышление',
    desc: 'Игра на инструменте развивает оба полушария мозга. Исследования показывают: музыканты лучше учатся.',
    age: 'от 5 лет',
    href: '/creative',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1600&h=900&fit=crop&auto=format&q=80',
    color: '#A78BFA',
  },
  {
    title: 'Шахматы',
    subtitle: 'Логика, стратегия, терпение',
    desc: 'Развивает аналитическое мышление и самоконтроль. Дети-шахматисты показывают лучшие результаты в учёбе.',
    age: 'от 5 лет',
    href: '/education',
    image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=1600&h=900&fit=crop&auto=format&q=80',
    color: '#00C896',
  },
  {
    title: 'Единоборства',
    subtitle: 'Дисциплина, самооборона, уверенность в себе',
    desc: 'Карате, дзюдо, тхэквондо — развивают характер, концентрацию и уважение к другим. Учат защищать себя и контролировать эмоции.',
    age: 'от 4 лет',
    href: '/sport/edinoborstva',
    image: '/images/edinoborstva-kids.jpg',
    color: '#FF6B35',
  },
  {
    title: 'Танцы',
    subtitle: 'Ритм, уверенность, социализация',
    desc: 'Развивает чувство ритма, пластику и уверенность в себе. Помогает раскрепоститься даже стеснительным детям.',
    age: 'от 3 лет',
    href: '/creative',
    image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=1600&h=900&fit=crop&auto=format&q=80',
    color: '#FF6584',
  },
  {
    title: 'Чтение',
    subtitle: 'Воображение, словарный запас, интеллект',
    desc: 'Привычка читать — лучшее, что можно дать ребёнку. Формирует кругозор, эмпатию и успеваемость.',
    age: 'от 4 лет',
    href: '/education',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1600&h=900&fit=crop&auto=format&q=80',
    color: '#4ECDC4',
  },
]

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setCurrent(c => (c + 1) % slides.length), 5000)
    return () => clearInterval(t)
  }, [paused])

  const go = (i: number) => {
    setCurrent((i + slides.length) % slides.length)
    setPaused(true)
  }

  const s = slides[current]

  return (
    <div className="px-4 sm:px-6 pt-6 pb-2">
      <div className="relative rounded-2xl overflow-hidden" style={{ minHeight: 460 }}>

        {/* Фото */}
        {slides.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === current ? 1 : 0 }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(7,7,15,0.90) 0%, rgba(7,7,15,0.65) 50%, rgba(7,7,15,0.20) 100%)' }} />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(7,7,15,0.85) 0%, transparent 55%)' }} />
          </div>
        ))}

        {/* Цветная полоска */}
        <div
          className="absolute left-0 top-6 bottom-6 w-[3px] rounded-full z-10 transition-all duration-500"
          style={{ background: s.color, boxShadow: `0 0 20px ${s.color}88` }}
        />

        {/* Контент */}
        <div className="relative z-10 px-8 sm:px-14 py-12 max-w-xl">
          <div className="flex items-center gap-3 mb-5">
            <span
              className="text-[10px] font-bold tracking-[0.35em] uppercase px-3 py-1 rounded-full border"
              style={{ color: s.color, borderColor: s.color + '50', background: s.color + '15' }}
            >
              {s.age}
            </span>
            <span className="text-white/25 text-xs">·</span>
            <span className="text-white/30 text-xs tracking-widest uppercase">{String(current + 1).padStart(2,'0')} / {String(slides.length).padStart(2,'0')}</span>
          </div>

          <h2
            key={`t-${current}`}
            className="text-4xl sm:text-5xl font-black text-white leading-none mb-3"
            style={{ animation: 'slideUp 0.5s ease forwards' }}
          >
            {s.title}
          </h2>

          <p
            key={`s-${current}`}
            className="text-sm font-semibold mb-4 tracking-wide"
            style={{ color: s.color, animation: 'slideUp 0.5s ease 0.05s both' }}
          >
            {s.subtitle}
          </p>

          <p
            key={`d-${current}`}
            className="text-white/50 text-sm leading-relaxed mb-8 max-w-sm"
            style={{ animation: 'slideUp 0.5s ease 0.1s both' }}
          >
            {s.desc}
          </p>

          <Link
            href={s.href}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-all hover:scale-105"
            style={{ background: s.color }}
          >
            Подробнее →
          </Link>
        </div>

        {/* Стрелки */}
        <button
          onClick={() => go(current - 1)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
          style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(8px)' }}
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={() => go(current + 1)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
          style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(8px)' }}
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>

        {/* Точки */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? 24 : 7,
                height: 7,
                background: i === current ? s.color : 'rgba(255,255,255,0.2)',
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
