import type { Metadata } from 'next'
import { ServicesHashScroll } from '@/components/services/hub/ServicesHashScroll'
import { ServicesLp } from '@/components/services/hub/lp/ServicesLp'

const description = '相談・設計からWeb・業務ツール・AI製作まで。課題の整理と実装を同じチームで一気通貫に伴走します。'

const title = 'Web制作・業務システム開発・AI導入支援｜ideal'

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    url: './',
    title,
    description,
  },
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--site-bg)]">
      <ServicesHashScroll />
      <ServicesLp />
    </div>
  )
}
