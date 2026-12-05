import type { Metadata } from 'next'
import { TopFeaturedDemoShowcase } from '@/components/sections/demo-first/TopFeaturedDemoShowcase'
import { LpHeading } from '@/components/services/hub/lp/ServicesLpParts'
import { getTopFeaturedDemos } from '@/data/demo-first/top-featured-demos'

const title = '触って試せるシステム開発'

export const metadata: Metadata = {
  title,
  description: '現場写真の整理、規程への質問、品質管理など、業務システムのデモを試せます。',
}

export default function DemosPage() {
  return (
    <div className="svc-lp">
      <div className="mx-auto max-w-[1120px]">
        <section className="svc-w svc-sec">
          <div className="svc-wrap mx-auto max-w-[1080px]">
            <LpHeading as="h1" lines={[title]} reveal={false} />
          </div>
          <div className="mt-7">
            <TopFeaturedDemoShowcase demos={getTopFeaturedDemos()} />
          </div>
        </section>
      </div>
    </div>
  )
}
