type Illustration = 'left' | 'center' | 'right' | 'demos01' | 'demos02'
  | 'work_hero01' | 'work_hero02' | 'work_hero03'

const transparentPixel = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

export function HeroIllustration({ name, className }: {
  name: Illustration
  className: string
}) {
  const side = name === 'left' || name === 'right'
  const center = name === 'center'
  const widths = side ? [256, 512, 768] : center ? [500, 1000, 1500] : [320, 640, 960]
  const sizes = side ? 'min(248px, 24vw)'
    : center ? '(min-width: 1024px) 500px, min(460px, 100vw - 40px)'
    : name.startsWith('demos') ? '(min-width: 1024px) 280px, min(200px, 50vw)'
    : '(min-width: 1024px) 380px, 280px'
  const src = (width: number) => `/images/hero/${name}-${width}.webp`

  return (
    <picture className="contents">
      {/* source が親グリッドのセルを占有しないようにする */}
      <source
        style={{ display: 'none' }}
        media={side ? '(min-width: 1024px)' : undefined}
        srcSet={widths.map(w => `${src(w)} ${w}w`).join(', ')}
        sizes={sizes}
      />
      <img
        src={side ? transparentPixel : src(widths[1])}
        width={side ? 1752 : center ? 2720 : 2336}
        height={side ? 2336 : center ? 1530 : 1752}
        style={{ aspectRatio: side ? '3 / 4' : center ? '16 / 9' : '4 / 3' }}
        fetchPriority={center ? 'high' : undefined}
        alt=""
        aria-hidden="true"
        className={className}
      />
    </picture>
  )
}
