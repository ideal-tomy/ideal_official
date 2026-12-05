'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, type CSSProperties, type RefObject } from 'react'
import {
  demoIntroHref,
  type TopFeaturedDemo,
  type TopFeaturedDemoId,
} from '@/data/demo-first/top-featured-demos'
import { DemoCardMiniMotion } from './DemoCardMiniMotion'
import { DemoCardMotion } from './DemoCardMotion'

/** 重なったときに前のカードの上端が残るよう、隣り合うカードの青を変える */
const CARD_TONES = [
  'linear-gradient(150deg, #1f5ac4 0%, #2b6fe0 55%, #5b8fe8 100%)',
  'linear-gradient(150deg, #173f8f 0%, #2a5bc8 55%, #4f7fe0 100%)',
  'linear-gradient(150deg, #1d6fa8 0%, #2e8fcb 55%, #5fb0dd 100%)',
  'linear-gradient(150deg, #23346f 0%, #3a4fa8 55%, #5d6fcf 100%)',
  'linear-gradient(150deg, #155f99 0%, #1f7abf 55%, #3399cc 100%)',
  'linear-gradient(150deg, #2f3f86 0%, #5d5f97 55%, #7f84c4 100%)',
  'linear-gradient(150deg, #143a73 0%, #1f5ac4 55%, #2e8fcb 100%)',
  'linear-gradient(150deg, #1a4c9e 0%, #3a74d6 55%, #7fb2e8 100%)',
]

const STACK_STEP = 9
const STACK_GAP_BELOW_HEADER = 12

function stickyHeaderHeight(): number {
  for (const header of Array.from(document.querySelectorAll('header'))) {
    const { position, display } = window.getComputedStyle(header)
    if (display !== 'none' && (position === 'sticky' || position === 'fixed')) {
      return header.getBoundingClientRect().height
    }
  }
  return 0
}

function useStackedCards(listRef: RefObject<HTMLOListElement | null>, stackOnDesktop: boolean) {
  useEffect(() => {
    const list = listRef.current
    if (!list) return

    const mobile = window.matchMedia('(max-width: 767px)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const cards = Array.from(list.querySelectorAll<HTMLElement>('[data-stack-card]'))
    const anchors = list.querySelectorAll<HTMLElement>('[data-demo-anchor]')
    let frame = 0

    const paint = (card: HTMLElement, progress: number) => {
      card.style.transform =
        progress > 0
          ? `translate3d(0, ${(-7 * progress).toFixed(1)}px, 0) scale(${(1 - 0.07 * progress).toFixed(3)})`
          : ''
      const dim = card.querySelector<HTMLElement>('[data-stack-dim]')
      if (dim) dim.style.opacity = progress > 0 ? (0.45 * progress).toFixed(3) : ''
    }

    const update = () => {
      frame = 0
      const top = Math.round(stickyHeaderHeight() + STACK_GAP_BELOW_HEADER)
      list.style.setProperty('--df-stack-top', `${top}px`)
      const animate = (stackOnDesktop || mobile.matches) && !reduce.matches

      cards.forEach((card, index) => {
        const next = cards[index + 1]
        if (!animate || !next) {
          paint(card, 0)
          return
        }
        const pin = top + index * STACK_STEP
        const start = pin + card.offsetHeight
        const end = pin + 30
        const progress = (start - (anchors[index + 1] ?? next).getBoundingClientRect().top) / (start - end)
        paint(card, Math.min(1, Math.max(0, progress)))
      })
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    const reveal = (card: Element) => {
      if (card instanceof HTMLElement) card.dataset.in = 'true'
    }
    let observer: IntersectionObserver | null = null
    if (reduce.matches || !('IntersectionObserver' in window)) {
      cards.forEach(reveal)
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            reveal(entry.target)
            observer?.unobserve(entry.target)
          })
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
      )
      cards.forEach((card) => observer?.observe(card))
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    mobile.addEventListener('change', schedule)
    reduce.addEventListener('change', schedule)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      observer?.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      mobile.removeEventListener('change', schedule)
      reduce.removeEventListener('change', schedule)
      cards.forEach((card) => paint(card, 0))
    }
  }, [listRef, stackOnDesktop])
}

export type FeaturedDemoCard = {
  id: string
  category: string
  cardTitle: readonly string[]
  lead?: string
  tone: string
  href?: string
} & (
  | { motionId: TopFeaturedDemoId; previews?: never }
  | { motionId?: never; previews: readonly string[] }
)

function CardPreview({ demo }: { demo: FeaturedDemoCard }) {
  return (
    <span aria-hidden className="demo-stack-preview">
      {demo.motionId ? (
        <>
          <span className="relative block h-[212px] w-full max-w-[200px] overflow-hidden rounded-[14px] bg-white shadow-md md:h-[250px] lg:hidden">
            <DemoCardMiniMotion id={demo.motionId} />
          </span>
          <DemoCardMotion id={demo.motionId} />
        </>
      ) : (
        <span className="relative block h-[212px] w-full max-w-[200px] overflow-hidden rounded-[14px] bg-white shadow-md md:h-[250px]">
          {demo.previews.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              sizes="200px"
              className={index === 0 ? 'object-cover object-top' : 'demo-preview-next object-cover object-top'}
            />
          ))}
        </span>
      )}
    </span>
  )
}

export function FeaturedDemoStack({
  demos,
  anchored = false,
}: {
  demos: readonly FeaturedDemoCard[]
  anchored?: boolean
}) {
  const listRef = useRef<HTMLOListElement>(null)
  useStackedCards(listRef, anchored)

  return (
    <ol
      ref={listRef}
      role="list"
      className={`demo-stack${anchored ? ' demo-stack--anchored' : ''}`}
      style={{ '--df-stack-top': '69px' } as CSSProperties}
    >
      {demos.map((demo, index) => {
        const content = (
          <>
            <span data-stack-dim aria-hidden className="demo-stack-dim" />
            <div className="demo-stack-copy">
              <span className="text-xs font-bold text-white/90">{demo.category}</span>
              <h2 className="demo-stack-title">
                {demo.cardTitle.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </h2>
              {demo.lead && <p className="mt-3 text-sm leading-relaxed text-white/95">{demo.lead}</p>}
              {demo.href && <span className="demo-stack-cta">くわしく見る</span>}
            </div>
            <CardPreview demo={demo} />
          </>
        )
        const style = { background: demo.tone }

        return (
          <li key={demo.id} role="listitem" className="contents">
            {anchored && (
              <span
                id={`demo-${demo.id}`}
                data-demo-anchor
                tabIndex={-1}
                className="demo-stack-anchor"
                style={{ '--demo-stack-offset': `${index * STACK_STEP}px` } as CSSProperties}
              />
            )}
            <div
              data-stack-card
              className="demo-stack-card"
              style={{ '--demo-stack-offset': `${index * STACK_STEP}px` } as CSSProperties}
            >
              {demo.href ? (
                <Link href={demo.href} className="demo-stack-surface" style={style}>{content}</Link>
              ) : (
                <div className="demo-stack-surface" style={style}>{content}</div>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export function TopFeaturedDemoShowcase({ demos }: { demos: readonly TopFeaturedDemo[] }) {
  return (
    <FeaturedDemoStack
      demos={demos.map((demo, index) => ({
        id: demo.id,
        category: demo.category,
        cardTitle: demo.cardTitle,
        href: demoIntroHref(demo.id),
        tone: CARD_TONES[index % CARD_TONES.length],
        motionId: demo.id,
      }))}
    />
  )
}
