import Link from 'next/link'
import Logo from '@/components/Logo'
import ShareButton from '@/components/ShareButton'
import ExerciseChecklist from '@/components/ExerciseChecklist'

export interface WhoFitsItem { icon: string; title: string; desc: string; age: string; color: string }
export interface ProsConsItem { title: string; desc: string }
export interface Exercise { name: string; duration: string; desc: string; tip: string }
export interface ExerciseLevel { level: string; levelShort: string; sublabel: string; color: string; exercises: Exercise[] }
export interface WeekDay { day: string; focus: string; exercises: string }
export interface VideoItem { title: string; desc: string; id: string; label: string }
export interface MethodPhase { phase: string; age: string; color: string; focus: string; principles: string[]; tip: string }
export interface AgeRow { age: string; sessions: string; duration: string; focus: string; noNo: string }
export interface ResearchItem { title: string; source: string; color: string; content: string }
export interface GridImg { src: string; alt: string }

export interface SportData {
  title: string; icon: string; color: string; category: string; description: string
  bannerImg: string; bannerTitle: string; bannerSubtitle: string; gridImgs: GridImg[]
  whoFits: WhoFitsItem[]; pros: ProsConsItem[]; cons: ProsConsItem[]
  homeExercises: ExerciseLevel[]; weeklyPlan: WeekDay[]; videos: VideoItem[]
  methodology: MethodPhase[]; ageGuide: AgeRow[]; updates: ResearchItem[]
}

export default function SportPageLayout({ data }: { data: SportData }) {
  const c = data.color

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <Link href="/sport" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">← Спорт</Link>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl">{data.icon}</span>
          <div>
            <p className="text-sm tracking-[0.35em] uppercase text-white/30 mb-1">Детский спорт</p>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">{data.title} для детей</h1>
          </div>
        </div>
        <div className="flex items-center gap-3 mt-4">
          <p className="text-white/50 text-xl max-w-2xl leading-relaxed flex-1">{data.description}</p>
          <ShareButton title={`${data.title} для детей`} />
        </div>
      </section>

      {/* Баннер */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
        <div className="relative rounded-2xl overflow-hidden" style={{ height: 340 }}>
          <img src={data.bannerImg} alt={data.title} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)' }} />
          <div className="relative z-10 p-8 h-full flex flex-col justify-end max-w-md">
            <p className="text-sm font-bold tracking-widest uppercase mb-2" style={{ color: c }}>{data.category}</p>
            <h2 className="text-2xl font-black text-white leading-tight mb-2">{data.bannerTitle}</h2>
            <p className="text-white/50 text-base leading-relaxed">{data.bannerSubtitle}</p>
          </div>
        </div>
      </section>

      {/* Кому подходит */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-sm tracking-[0.35em] uppercase mb-6">Кому подходит</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.whoFits.map(w => (
            <div key={w.title} className="rounded-2xl border p-5" style={{ borderColor: w.color + '25', background: w.color + '07' }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{w.icon}</span>
                <div>
                  <h3 className="font-bold text-white text-base leading-tight">{w.title}</h3>
                  <span className="text-xs font-bold" style={{ color: w.color }}>{w.age}</span>
                </div>
              </div>
              <p className="text-sm text-white/50 leading-relaxed">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Плюсы и минусы */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-sm tracking-[0.35em] uppercase mb-6">Плюсы и минусы</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-emerald-500/20 p-6" style={{ background: 'rgba(0,200,150,0.05)' }}>
            <p className="text-sm font-bold tracking-wider uppercase mb-4" style={{ color: '#00C896' }}>✓ Преимущества</p>
            <div className="space-y-4">
              {data.pros.map(p => (
                <div key={p.title} className="flex gap-3">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full flex-none" style={{ background: '#00C896' }} />
                  <div>
                    <p className="text-base font-semibold text-white mb-0.5">{p.title}</p>
                    <p className="text-sm text-white/45 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-red-500/20 p-6" style={{ background: 'rgba(255,60,60,0.04)' }}>
            <p className="text-sm font-bold tracking-wider uppercase mb-4 text-red-400/70">✗ Недостатки</p>
            <div className="space-y-4">
              {data.cons.map(con => (
                <div key={con.title} className="flex gap-3">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full flex-none bg-red-500/50" />
                  <div>
                    <p className="text-base font-semibold text-white mb-0.5">{con.title}</p>
                    <p className="text-sm text-white/45 leading-relaxed">{con.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Упражнения дома */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-sm tracking-[0.35em] uppercase mb-2">Упражнения дома — от новичка до продвинутого</h2>
        <p className="text-white/30 text-base mb-6">Нужен минимум инвентаря. Можно заниматься дома.</p>
        <div className="grid grid-cols-3 gap-3 mb-8">
          {data.gridImgs.map(img => (
            <div key={img.src} className="rounded-xl overflow-hidden" style={{ height: 140 }}>
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
        <ExerciseChecklist
          exercises={data.homeExercises}
          storageKey={data.title}
          accentColor={data.color}
        />
      </section>

      {/* Программа на неделю */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <div className="rounded-2xl border border-white/8 p-6 sm:p-8">
          <h2 className="font-bold text-white text-xl mb-2">Программа домашних тренировок на неделю</h2>
          <p className="text-white/35 text-base mb-6">Для самостоятельных занятий или в дополнение к секции</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.weeklyPlan.map(d => (
              <div key={d.day} className="flex gap-4">
                <div className="w-32 flex-none">
                  <p className="font-bold text-white text-base">{d.day}</p>
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: c }}>{d.focus}</span>
                </div>
                <p className="text-sm text-white/45 leading-relaxed">{d.exercises}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Видео */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-sm tracking-[0.35em] uppercase mb-2">Видео для обучения</h2>
        <p className="text-white/30 text-base mb-6">Смотреть вместе с ребёнком перед тренировкой.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {data.videos.map(v => (
            <div key={v.id} className="rounded-2xl overflow-hidden border border-white/8" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <div className="relative" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  src={`https://www.youtube.com/embed/${v.id}?rel=0&modestbranding=1`}
                  title={v.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
              <div className="p-4">
                <span className="text-xs font-bold px-2 py-0.5 rounded-md" style={{ background: c + '20', color: c }}>{v.label}</span>
                <h3 className="font-bold text-white text-base mb-1 mt-2">{v.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Методика */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-sm tracking-[0.35em] uppercase mb-6">Современная методика тренировок</h2>
        <div className="space-y-4">
          {data.methodology.map(m => (
            <div key={m.phase} className="rounded-2xl border p-6 sm:p-8" style={{ borderColor: m.color + '25', background: m.color + '07' }}>
              <div className="flex flex-col sm:flex-row sm:gap-10">
                <div className="sm:w-52 flex-none mb-5 sm:mb-0">
                  <span className="inline-block px-2 py-0.5 rounded-md text-xs font-bold mb-2" style={{ background: m.color + '20', color: m.color }}>{m.age}</span>
                  <h3 className="font-black text-white text-lg leading-tight mb-1">{m.phase}</h3>
                  <p className="text-sm text-white/40 italic">{m.focus}</p>
                </div>
                <div className="flex-1">
                  <ul className="space-y-2 mb-5">
                    {m.principles.map((p, i) => (
                      <li key={i} className="flex items-start gap-3 text-base text-white/70">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-none" style={{ background: m.color }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-xl px-4 py-3 text-base text-white/60 leading-relaxed" style={{ background: m.color + '12', borderLeft: `3px solid ${m.color}50` }}>
                    <span className="font-semibold" style={{ color: m.color }}>Факт: </span>{m.tip}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Нагрузка по возрасту */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-sm tracking-[0.35em] uppercase mb-6">Нагрузка по возрасту</h2>
        <div className="rounded-2xl border border-white/8 overflow-hidden">
          <div className="grid grid-cols-5 gap-0 px-4 py-2 bg-white/3 text-sm text-white/25 uppercase tracking-wider font-bold">
            <span>Возраст</span><span>Занятий</span><span>Длит.</span><span>Фокус</span><span>Запрещено</span>
          </div>
          {data.ageGuide.map((g, i) => (
            <div key={g.age} className={`grid grid-cols-5 gap-0 px-4 py-4 text-sm ${i % 2 === 0 ? 'bg-white/2' : ''}`} style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
              <span className="font-bold" style={{ color: c }}>{g.age}</span>
              <span className="text-white/70">{g.sessions}</span>
              <span className="text-white/70">{g.duration}</span>
              <span className="text-white/50 text-sm leading-tight">{g.focus}</span>
              <span className="text-red-400/70 text-sm leading-tight">{g.noNo}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Исследования */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-white/30 text-sm tracking-[0.35em] uppercase mb-6">Актуальные данные и исследования</h2>
        <div className="space-y-3">
          {data.updates.map(u => (
            <div key={u.title} className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: u.color + '25', background: u.color + '07' }}>
              <div className="flex flex-col sm:flex-row sm:gap-6">
                <div className="sm:w-64 flex-none mb-3 sm:mb-0">
                  <h3 className="font-bold text-white text-lg leading-tight mb-1">{u.title}</h3>
                  <p className="text-sm text-white/25">{u.source}</p>
                </div>
                <p className="text-base text-white/60 leading-relaxed">{u.content}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/5 py-10 flex flex-col items-center gap-3">
        <Logo size="md" href="/" />
        <p className="text-white/20 text-sm tracking-[0.3em] uppercase">Платформа для умных родителей</p>
      </footer>
    </div>
  )
}
