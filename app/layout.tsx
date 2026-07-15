import type { Metadata } from 'next'
import { Nunito } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import PageBackground from '@/components/PageBackground'
import BackToTop from '@/components/BackToTop'
import MobileNav from '@/components/MobileNav'
import SideDecorations from '@/components/SideDecorations'

const nunito = Nunito({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-nunito',
})

export const metadata: Metadata = {
  title: { default: 'Sportik — спорт и развитие', template: '%s | Sportik' },
  description: 'Sportik — всё о спорте: база секций и клубов, детское развитие, мероприятия, спортивное питание и магазины',
  keywords: ['спорт', 'секции', 'клубы', 'дети', 'спортивное питание', 'мероприятия'],
  openGraph: {
    type: 'website',
    siteName: 'Sportik',
    title: 'Sportik — все о здоровом спорте',
    description: 'База секций и клубов, детское развитие, мероприятия, спортивное питание',
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={nunito.variable}>
      <body className="min-h-screen bg-white text-[#1a1a2e] font-[family-name:var(--font-nunito)] pb-14 sm:pb-0">
        <PageBackground />
        <SideDecorations />
        <Header />
        <main>{children}</main>
        <BackToTop />
        <MobileNav />
      </body>
    </html>
  )
}
