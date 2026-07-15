import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Мероприятия',
  description: 'Спортивные соревнования, турниры и марафоны в вашем городе — предстоящие события',
}

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return children
}
