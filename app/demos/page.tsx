import { HeroIllustration } from '@/components/HeroIllustration'
import type { Metadata } from 'next'
import { DemoTitleToc } from '@/components/sections/demo-first/DemoTitleToc'
import { FeaturedDemoStack } from '@/components/sections/demo-first/TopFeaturedDemoShowcase'
import { LpHeading } from '@/components/services/hub/lp/ServicesLpParts'
import { demosPageCards } from '@/data/demo-first/demos-page'

const title = '触って試せるシステム開発'
const titleLines = ['触って試せる', 'システム開発'] as const
const tocItems = demosPageCards.map(({ id, title }) => ({ id, title }))

export const metadata: Metadata = {
  title,
  openGraph: { title, url: './' },
  description: '建設・接客・飲食・製造・介護・物流・保育・防災の業務を、実際に触って試せる10件のデモで紹介します。',
}

export default function DemosPage() {
  return (
    <div className="svc-lp demos-layout">
      <div className="demos-heading">
        <HeroIllustration name="demos01" className="demos-illust demos-illust--left" />
        <LpHeading as="h1" lines={titleLines} reveal={false} />
        <HeroIllustration name="demos02" className="demos-illust demos-illust--right" />
      </div>
      <DemoTitleToc items={tocItems} />
      <div className="demos-content">
        <FeaturedDemoStack demos={demosPageCards} anchored />
      </div>
    </div>
  )
}
