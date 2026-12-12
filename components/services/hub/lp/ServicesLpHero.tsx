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
      <img
        src="/images/hero/left.png"
        alt=""
        className="svc-hero-illust svc-hero-illust--left"
        aria-hidden="true"
      />
      <img
        src="/images/hero/center.png"
        alt=""
        className="svc-hero-illust svc-hero-illust--top"
        aria-hidden="true"
      />
      <img
        src="/images/hero/right.png"
        alt=""
        className="svc-hero-illust svc-hero-illust--right"
        aria-hidden="true"
      />
      <div className="svc-wrap svc-hero-text">
        <Eyebrow>{eyebrow}</Eyebrow>
        <LpHeading as="h1" lines={heading} />
        <p className="svc-body">{body}</p>
      </div>
    </header>
  )
}
