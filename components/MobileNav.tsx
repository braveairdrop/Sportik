'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV = [
  { href: '/',        icon: '🏠', label: 'Главная' },
  { href: '/map',     icon: '🗺', label: 'Карта' },
  { href: '/events',  icon: '📅', label: 'События' },
  { href: '/shops',   icon: '🛍', label: 'Магазины' },
  { href: '/dashboard', icon: '👤', label: 'Профиль' },
]

export default function MobileNav() {
  const pathname = usePathname()

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 sm:hidden border-t border-white/8 pb-safe"
      style={{ background: 'rgba(12,11,10,0.97)', backdropFilter: 'blur(20px)' }}
    >
      <div className="flex">
        {NAV.map(item => {
          const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex-1 flex flex-col items-center justify-center py-2.5 gap-0.5 transition-all"
              style={{ color: isActive ? '#FFD700' : 'rgba(255,255,255,0.28)' }}
            >
              <span className="text-xl leading-none">{item.icon}</span>
              <span className="text-[10px] font-semibold">{item.label}</span>
              {isActive && (
                <span className="absolute bottom-0 w-8 h-0.5 rounded-full" style={{ background: '#FFD700' }} />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
