'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { ChevronDown } from 'lucide-react'
import Logo from './Logo'
import { createClient } from '@/lib/supabase/client'
import SearchModal from './SearchModal'

const menuParents = [
  {
    label: 'Спорт',
    icon: '🏃',
    href: '/sport',
    subs: ['Футбол', 'Гимнастика', 'Плавание', 'Танцы', 'Единоборства', 'Лёгкая атлетика', 'Хоккей', 'Большой теннис', 'Велоспорт'],
    subHrefs: {
      'Футбол': '/sport/futbol',
      'Гимнастика': '/sport/gimnastika',
      'Плавание': '/sport/plavanie',
      'Танцы': '/sport/tantsy',
      'Единоборства': '/sport/edinoborstva',
      'Лёгкая атлетика': '/sport/atletika',
      'Хоккей': '/sport/hokkei',
      'Большой теннис': '/sport/tennis',
      'Велоспорт': '/sport/velosport',
    },
  },
  {
    label: 'Творчество',
    icon: '🎨',
    href: '/creative',
    subs: ['Рисование', 'Музыка', 'Лепка', 'Театр', 'Фотография'],
  },
  {
    label: 'Обучение',
    icon: '📚',
    href: '/education',
    subs: ['Подготовка к школе', 'Логика и математика', 'Иностранные языки', 'Шахматы', 'Программирование'],
  },
  {
    label: 'Логопедия',
    icon: '🗣️',
    href: '/speech',
    subs: ['Артикуляционная гимнастика', 'Упражнения для речи', 'Советы логопеда'],
  },
  {
    label: 'Советы родителям',
    icon: '💡',
    href: '/advice',
    subs: ['Кризисы возраста', 'Поведение и дисциплина', 'Мотивация', 'Здоровье'],
  },
]

const menuAdult = [
  {
    label: 'Футбол',
    icon: '⚽',
    href: '/adult/futbol',
    subs: ['Техника владения мячом', 'Тактика и расстановки', 'Физическая подготовка', 'Для новичков'],
  },
  {
    label: 'Единоборства',
    icon: '🥋',
    href: '/adult/edinoborstva',
    subs: ['Бокс', 'ММА', 'Самбо и дзюдо', 'Методология тренировок'],
  },
  {
    label: 'Фитнес',
    icon: '💪',
    href: '/fitness',
    subs: ['Силовые тренировки', 'Кардио и выносливость', 'Питание спортсмена', 'Восстановление'],
  },
  {
    label: 'Циклический спорт',
    icon: '🚴',
    href: '/adult/velosport',
    subs: ['Бег и марафон', 'Велоспорт', 'Плавание', 'Триатлон'],
  },
  {
    label: 'Игровые виды',
    icon: '🏀',
    href: '/team-sports',
    subs: ['Баскетбол', 'Волейбол', 'Теннис', 'Хоккей'],
  },
  {
    label: 'Зимние виды',
    icon: '⛷️',
    href: '/winter',
    subs: ['Горные лыжи', 'Сноуборд', 'Беговые лыжи', 'Биатлон'],
  },
]

const parentsTabs = [
  { label: 'Спорт', href: '/sport', icon: '🏃' },
  { label: 'Творчество', href: '/creative', icon: '🎨' },
  { label: 'Обучение', href: '/education', icon: '📚' },
  { label: 'Логопедия', href: '/speech', icon: '🗣️' },
  { label: 'Советы', href: '/advice', icon: '💡' },
  { label: 'Подборщик', href: '/podborka', icon: '✨' },
  { label: 'Каталог', href: '/providers', icon: '🗂' },
]

export default function Header() {
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [unread, setUnread] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  const isHome = pathname === '/'
  const isParents = pathname === '/parents' || pathname.startsWith('/parents/')
  const isAdult = pathname === '/adult' || pathname.startsWith('/adult/')
  const menu = isAdult ? menuAdult : menuParents

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data: { user } }) => setUser(user))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!user) { setUnread(0); return }
    const supabase = createClient()

    const fetchUnread = async () => {
      const { count } = await supabase
        .from('messages')
        .select('id', { count: 'exact', head: true })
        .eq('to_user_id', user.id)
        .eq('read', false)
      setUnread(count ?? 0)
    }
    fetchUnread()

    const channel = supabase
      .channel('header_unread')
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public', table: 'messages',
        filter: `to_user_id=eq.${user.id}`,
      }, () => { setUnread(n => n + 1) })
      .on('postgres_changes', {
        event: 'UPDATE', schema: 'public', table: 'messages',
        filter: `to_user_id=eq.${user.id}`,
      }, () => { fetchUnread() })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [user])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <>
    {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    <header className="sticky top-0 z-50 border-b border-white/5" style={{ background: 'rgba(15,14,13,0.90)', backdropFilter: 'blur(16px)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">

        <Logo size="md" href="/" />

        {/* Центральная навигация */}
        <div className="flex items-center gap-1">
          {/* Карта организаций */}
          <button
            onClick={() => setSearchOpen(true)}
            className="hidden sm:flex items-center h-9 px-3 rounded-xl text-sm font-semibold text-white/55 hover:text-white hover:bg-white/5 transition-all"
          >
            Карта
          </button>

          <Link
            href="/events"
            className="hidden sm:flex items-center h-9 px-3 rounded-xl text-sm font-semibold text-white/55 hover:text-white hover:bg-white/5 transition-all"
          >
            События
          </Link>

          <Link
            href="/forum"
            className="hidden sm:flex items-center h-9 px-3 rounded-xl text-sm font-semibold text-white/55 hover:text-white hover:bg-white/5 transition-all"
          >
            Форум
          </Link>

          <Link
            href="/market"
            className="hidden sm:flex items-center h-9 px-3 rounded-xl text-sm font-semibold text-white/55 hover:text-white hover:bg-white/5 transition-all"
          >
            Маркет
          </Link>

          <Link
            href="/online"
            className="hidden sm:flex items-center h-9 px-3 rounded-xl text-sm font-semibold text-white/55 hover:text-white hover:bg-white/5 transition-all"
          >
            Тренировки
          </Link>

          {/* Подбор занятий — только в разделе для родителей */}
          {isParents && (
            <Link
              href="/podborka"
              className="hidden sm:flex items-center h-9 px-3 rounded-xl text-sm font-semibold transition-all border"
              style={{ borderColor: 'rgba(167,139,250,0.3)', color: '#A78BFA', background: 'rgba(167,139,250,0.07)' }}
            >
              Подбор занятий
            </Link>
          )}

          {/* Поиск по сайту */}
          <form
            action="/search"
            method="GET"
            className="hidden md:flex items-center rounded-xl border border-white/10 overflow-hidden hover:border-white/20 transition-all h-9"
            style={{ background: 'rgba(255,255,255,0.04)' }}
          >
            <span className="pl-3 text-white/30 text-sm">🔍</span>
            <input
              name="q"
              placeholder="Поиск..."
              className="px-2 text-sm text-white bg-transparent outline-none placeholder-white/25 w-28 focus:w-40 transition-all duration-200"
            />
          </form>

          {/* База знаний dropdown — только для родителей и взрослого спорта */}
          {(isParents || isAdult) && (
            <div ref={ref} className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-sm font-semibold text-white/70 hover:text-white hover:border-white/25 transition-all"
                style={{ background: open ? 'rgba(255,255,255,0.06)' : 'transparent' }}
              >
                База знаний
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
              </button>

              {open && (
                <div
                  className="absolute right-0 top-full mt-2 w-72 rounded-2xl border border-white/10 shadow-2xl overflow-y-auto"
                  style={{ maxHeight: 'calc(100vh - 80px)', background: 'rgba(18,17,16,0.98)', backdropFilter: 'blur(20px)' }}
                >
                  {menu.map((item, i) => (
                    <div key={item.href}>
                      {i > 0 && <div className="mx-4 h-px bg-white/5" />}
                      <div className="px-2 pt-2 pb-1">
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-all group"
                        >
                          <span className="text-xl">{item.icon}</span>
                          <span className="font-bold text-white text-sm">{item.label}</span>
                          <span className="ml-auto text-white/20 text-xs group-hover:text-white/40 transition-colors">→</span>
                        </Link>
                        <div className="pl-10 pb-1 space-y-0.5">
                          {item.subs.map(sub => {
                            const href = (item as any).subHrefs?.[sub]
                            return href ? (
                              <Link
                                key={sub}
                                href={href}
                                onClick={() => setOpen(false)}
                                className="block w-full text-left text-xs text-white/50 hover:text-white/80 px-3 py-1 rounded-lg hover:bg-white/5 transition-all font-medium"
                              >
                                {sub} →
                              </Link>
                            ) : (
                              <button
                                key={sub}
                                onClick={() => setOpen(false)}
                                className="block w-full text-left text-xs text-white/35 hover:text-white/70 px-3 py-1 rounded-lg hover:bg-white/5 transition-all"
                              >
                                {sub}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="mx-4 h-px bg-white/5" />
                  <div className="p-2">
                    <Link
                      href="/providers"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-all group"
                    >
                      <span className="text-xl">🗂</span>
                      <span className="font-bold text-white text-sm">Каталог услуг</span>
                      <span className="ml-auto text-white/20 text-xs group-hover:text-white/40 transition-colors">→</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Правый блок */}
        <div className="flex items-center gap-1 ml-auto">
          <Link
            href="/feedback"
            className="hidden sm:flex items-center px-3 py-2 rounded-xl text-sm font-semibold text-white/50 hover:text-white hover:bg-white/5 transition-all"
          >
            Контакты
          </Link>

          {user ? (
            <div className="flex items-center gap-1">
              <Link
                href="/dashboard/messages"
                className="relative w-9 h-9 rounded-xl flex items-center justify-center text-white/50 hover:text-white hover:bg-white/8 transition-all border border-white/10 hover:border-white/20"
                title="Сообщения"
              >
                ✉
                {unread > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full text-[10px] font-black text-black flex items-center justify-center"
                    style={{ background: '#FFD700' }}>
                    {unread > 9 ? '9+' : unread}
                  </span>
                )}
              </Link>
              <Link
                href="/dashboard"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white/50 hover:text-white hover:bg-white/8 transition-all border border-white/10 hover:border-white/20"
                title="Кабинет"
              >
                👤
              </Link>
            </div>
          ) : (
            <Link
              href="/auth/login"
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white/50 hover:text-white hover:bg-white/8 transition-all border border-white/10 hover:border-white/20"
              title="Войти"
            >
              👤
            </Link>
          )}

          {user && (
            <button
              onClick={handleSignOut}
              className="px-3 py-2 rounded-xl text-xs text-white/30 hover:text-white/60 hover:bg-white/5 transition-all"
            >
              Выйти
            </button>
          )}
        </div>
      </div>
    </header>
    </>
  )
}
