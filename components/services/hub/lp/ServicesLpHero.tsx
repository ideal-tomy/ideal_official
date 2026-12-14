import { HeroIllustration } from '@/components/HeroIllustration'
import { Eyebrow, LpHeading } from './ServicesLpParts'

/** 帯の直下に置く共通ヒーロー。文言だけ差し替え、イラストのサイズは固定 */
export function ServicesLpHero({
  eyebrow,
  heading,
  body,
}: {
  eyebrow: string
  heading: readonly string[]
  body: string
}) {
  return (
    <header className="svc-hero">
      <HeroIllustration name="left" className="svc-hero-illust svc-hero-illust--left" />
      <HeroIllustration name="center" className="svc-hero-illust svc-hero-illust--top" />
      <HeroIllustration name="right" className="svc-hero-illust svc-hero-illust--right" />
      <div className="svc-wrap svc-hero-text">
        <Eyebrow>{eyebrow}</Eyebrow>
        <LpHeading as="h1" lines={heading} />
        <p className="svc-body">{body}</p>
      </div>
    </header>
  )
}
