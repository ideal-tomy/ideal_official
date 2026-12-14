import type { Metadata } from 'next'
import { JetBrains_Mono, Noto_Sans_JP, Space_Grotesk } from 'next/font/google'
import { LabHashScroll } from '@/components/lab/LabHashScroll'
import {
  LabContact,
  LabInstrument,
  LabPhilosophy,
} from '@/components/lab/LabAreaViews'

const labDisplay = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-lab-display',
  display: 'swap',
  preload: false,
})

const labMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-lab-mono',
  display: 'swap',
  preload: false,
})

const labSans = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-lab-sans',
  display: 'swap',
  preload: false,
})

const labDescription =
  '計器の前提になっている思想の文章です。仕組みそのものは、LAB の計器で動かせます。'

export const metadata: Metadata = {
  title: 'LAB | ideal',
  description: labDescription,
  openGraph: {
    url: './',
    title: 'LAB | ideal',
    description: labDescription,
  },
}

export default function LabHubPage() {
  return (
    <div className={`lab-page min-h-screen ${labDisplay.variable} ${labMono.variable} ${labSans.variable}`}>
      <LabHashScroll />
      <LabPhilosophy />
      <LabInstrument />
      <LabContact />
    </div>
  )
}
