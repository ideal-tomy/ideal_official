import Link from 'next/link'
import {
  servicesLpAbout,
  servicesLpProcessRibbon,
  servicesLpRoi,
  servicesLpStart,
  servicesLpThinking,
  servicesLpTopics,
} from '@/data/services/hub'
import { ServicesLpCarousel } from './ServicesLpCarousel'
import { ServicesLpContact } from './ServicesLpContact'
import { ServicesLpExamples } from './ServicesLpExamples'
import { ServicesLpMotion } from './ServicesLpMotion'
import { ServicesLpHero } from './ServicesLpHero'
import { BrandRibbon, Eyebrow, LpHeading, Ribbon } from './ServicesLpParts'
import { ServicesLpRoiCalc } from './ServicesLpRoiCalc'
import { ServicesLpSteps } from './ServicesLpSteps'
import { ServicesLpToc } from './ServicesLpToc'

const ROOT_ID = 'services-lp'

/** サービスページ。帯とイラストのヒーローの下から、白い列にカード以降を並べる */
export function ServicesLp() {
  return (
    <div id={ROOT_ID} className="svc-lp">
      <ServicesLpMotion rootId={ROOT_ID} />
      <ServicesLpToc rootId={ROOT_ID} heroId="svc-hero" />

      <div className="svc-hero-band" id="svc-hero">
        <Ribbon items={servicesLpTopics} reverse />
        <ServicesLpHero
          eyebrow={servicesLpAbout.eyebrow}
          heading={servicesLpAbout.heading}
          body={servicesLpAbout.body}
        />
      </div>

      <div className="svc-col">
        <section id="about" className="svc-w svc-about">
          <ServicesLpCarousel />
        </section>

        <BrandRibbon lead={servicesLpProcessRibbon.lead} steps={servicesLpProcessRibbon.steps} />

        <section className="svc-d svc-sec svc-after-brand">
          <div className="svc-wrap">
            <Eyebrow>{servicesLpThinking.eyebrow}</Eyebrow>
            <LpHeading lines={servicesLpThinking.heading} />
            <p className="svc-body">{servicesLpThinking.body}</p>
          </div>
        </section>

        <ServicesLpSteps />

        <section className="svc-d svc-sec">
          <div className="svc-wrap svc-center">
            <Eyebrow>{servicesLpStart.eyebrow}</Eyebrow>
            <LpHeading lines={servicesLpStart.heading} />
            <p className="svc-body svc-left">{servicesLpStart.body}</p>
            <Link href="#examples" className="svc-btn">
              {servicesLpStart.cta}
            </Link>
            <Link href="/demos" className="svc-btn">
              デモを見る
            </Link>
          </div>
        </section>

        <ServicesLpExamples />

        <BrandRibbon lead={servicesLpProcessRibbon.lead} steps={servicesLpProcessRibbon.steps} />

        <section id="roi" className="svc-roi">
          <div className="svc-roi-layout">
            <div className="svc-roi-head">
              <div>
                <Eyebrow>{servicesLpRoi.eyebrow}</Eyebrow>
                <LpHeading lines={servicesLpRoi.heading} reveal={false} />
              </div>
              <p>{servicesLpRoi.body}</p>
            </div>
            <ServicesLpRoiCalc />
          </div>
        </section>

        <ServicesLpContact />
      </div>
    </div>
  )
}
