import type { Metadata } from 'next'
import { og } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Industries We Serve — Marketing by Industry',
  description: 'Marketing strategies tailored to New Zealand real estate, healthcare, hospitality, trades, e-commerce, professional services and more.',
  alternates: { canonical: '/industries' },
  openGraph: og('Industries We Serve | NEXTXEN', 'Marketing strategies tailored to New Zealand real estate, healthcare, hospitality, trades, e-commerce, professional services and more.', '/industries'),
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
