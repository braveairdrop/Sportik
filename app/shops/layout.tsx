import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Спортивные магазины',
  description: 'Поиск спортивных товаров по всем магазинам — экипировка, одежда, спортивное питание',
}

export default function ShopsLayout({ children }: { children: React.ReactNode }) {
  return children
}
