import type { Metadata } from 'next'
import { DemoTitleToc } from '@/components/sections/demo-first/DemoTitleToc'
import { FeaturedDemoStack } from '@/components/sections/demo-first/TopFeaturedDemoShowcase'
import { LpHeading } from '@/components/services/hub/lp/ServicesLpParts'
import { demosPageCards } from '@/data/demo-first/demos-page'

const title = '触って試せるシステム開発'
const tocItems = demosPageCards.map(({ id, title }) => ({ id, title }))

export const metadata: Metadata = {
  title,
  description: '現場写真の整理、案内チャット、シフト作成、品質管理、介護記録のデモを紹介します。',
}

export default function DemosPage() {
  return (
    <div className="svc-lp demos-layout">
      <div className="demos-heading">
        <LpHeading as="h1" lines={[title]} reveal={false} />
      </div>
      <DemoTitleToc items={tocItems} />
      <div className="demos-content">
        <FeaturedDemoStack demos={demosPageCards} anchored />
      </div>
    </div>
  )
}
