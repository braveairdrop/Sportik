import Link from 'next/link'
import Logo from '@/components/Logo'

export default function HomePage() {
  return (
    <div className="h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 sm:px-6 py-5 relative overflow-hidden">
      {/* Фоновые кольца */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{ border: '1px solid rgba(255,215,0,0.08)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full"
          style={{ border: '1px solid rgba(255,215,0,0.04)' }} />
      </div>

      {/* Лого */}
      <div className="mb-6 text-center relative z-10">
        <Logo size="lg" />
        <p className="text-white/30 text-sm mt-2 tracking-[0.15em]">Sportik — все о здоровом спорте</p>
      </div>

      <div className="w-full max-w-2xl relative z-10 flex flex-col gap-3">

        {/* Главные разделы */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/parents"
            className="group rounded-2xl border p-6 flex flex-col gap-3 transition-all duration-300 hover:scale-[1.02] relative overflow-hidden"
            style={{ background: 'rgba(255,107,53,0.06)', borderColor: 'rgba(255,107,53,0.22)' }}
          >
            <div className="absolute -bottom-7 -right-7 text-[100px] opacity-[0.05] select-none group-hover:scale-110 transition-transform duration-500">👨‍👩‍👧</div>
            <span className="text-4xl">👨‍👩‍👧</span>
            <div>
              <h2 className="text-xl font-black text-white mb-1 leading-tight">Для родителей</h2>
              <p className="text-white/40 text-xs leading-relaxed">
                Выбор секций по возрасту и целям, каталог на карте, советы психологов, логопедия, творчество и ИИ-подборщик занятий
              </p>
            </div>
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase mt-auto" style={{ color: '#FF6B35' }}>Перейти →</span>
          </Link>

          <Link
            href="/adult"
            className="group rounded-2xl border p-6 flex flex-col gap-3 transition-all duration-300 hover:scale-[1.02] relative overflow-hidden"
            style={{ background: 'rgba(0,180,216,0.06)', borderColor: 'rgba(0,180,216,0.22)' }}
          >
            <div className="absolute -bottom-7 -right-7 text-[100px] opacity-[0.05] select-none group-hover:scale-110 transition-transform duration-500">🏟</div>
            <span className="text-4xl">🏟</span>
            <div>
              <h2 className="text-xl font-black text-white mb-1 leading-tight">Взрослый спорт</h2>
              <p className="text-white/40 text-xs leading-relaxed">
                База знаний по футболу, единоборствам, бегу и велоспорту. Методики для новичков и профи, тактика и восстановление
              </p>
            </div>
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase mt-auto" style={{ color: '#00B4D8' }}>Перейти →</span>
          </Link>
        </div>

        {/* Дополнительные разделы */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/online"
            className="group rounded-2xl border p-5 flex items-center gap-4 transition-all duration-300 hover:scale-[1.02] relative overflow-hidden"
            style={{ background: 'rgba(167,139,250,0.05)', borderColor: 'rgba(167,139,250,0.2)' }}
          >
            <div className="absolute -bottom-4 -right-4 text-[70px] opacity-[0.05] select-none group-hover:scale-110 transition-transform duration-500">🎽</div>
            <span className="text-3xl flex-shrink-0">🎽</span>
            <div>
              <h2 className="text-sm font-black text-white mb-1 leading-tight">Онлайн-тренировки</h2>
              <p className="text-white/35 text-xs leading-relaxed">
                Занятия с тренером онлайн — инд. или в группе, любой вид спорта и точка мира
              </p>
            </div>
          </Link>

          <Link
            href="/shops"
            className="group rounded-2xl border p-5 flex items-center gap-4 transition-all duration-300 hover:scale-[1.02] relative overflow-hidden"
            style={{ background: 'rgba(255,215,0,0.05)', borderColor: 'rgba(255,215,0,0.18)' }}
          >
            <div className="absolute -bottom-4 -right-4 text-[70px] opacity-[0.05] select-none group-hover:scale-110 transition-transform duration-500">🛍</div>
            <span className="text-3xl flex-shrink-0">🛍</span>
            <div>
              <h2 className="text-sm font-black text-white mb-1 leading-tight">Спортивные магазины</h2>
              <p className="text-white/35 text-xs leading-relaxed">
                Каталог магазинов экипировки и инвентаря — онлайн и офлайн, для любого бюджета
              </p>
            </div>
          </Link>
        </div>

        <Link
          href="/nutrition"
          className="group rounded-2xl border p-5 flex items-center gap-5 transition-all duration-300 hover:scale-[1.01] relative overflow-hidden"
          style={{ background: 'rgba(0,200,150,0.05)', borderColor: 'rgba(0,200,150,0.18)' }}
        >
          <div className="absolute -bottom-4 -right-4 text-[70px] opacity-[0.05] select-none group-hover:scale-110 transition-transform duration-500">💊</div>
          <span className="text-3xl flex-shrink-0">💊</span>
          <div>
            <h2 className="text-base font-black text-white mb-1 leading-tight">Спортивное питание</h2>
            <p className="text-white/35 text-xs leading-relaxed">
              Протеин, витамины и добавки — разбираем состав честно, без рекламы и мифов
            </p>
          </div>
          <span className="text-[11px] font-bold tracking-widest uppercase ml-auto flex-shrink-0" style={{ color: '#00C896' }}>→</span>
        </Link>

      </div>

      <footer className="mt-5 text-white/15 text-xs tracking-[0.3em] uppercase relative z-10">
        Sportik · все виды спорта
      </footer>
    </div>
  )
}
