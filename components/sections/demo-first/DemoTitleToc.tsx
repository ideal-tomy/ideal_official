'use client'

import { useEffect, useState, type MouseEvent } from 'react'

type Item = { id: string; title: string }

export function DemoTitleToc({ items }: { items: readonly Item[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id)

  useEffect(() => {
    const anchors = items
      .map(({ id }) => document.getElementById(`demo-${id}`))
      .filter((anchor): anchor is HTMLElement => anchor !== null)
    let scrollFrame = 0
    let hashFrame = 0

    const updateActive = () => {
      scrollFrame = 0
      let current = anchors[0]
      for (const anchor of anchors) {
        const margin = parseFloat(getComputedStyle(anchor).scrollMarginTop)
        if (anchor.getBoundingClientRect().top > margin + 12) break
        current = anchor
      }
      setActiveId(current?.id.slice('demo-'.length))
    }
    const schedule = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateActive)
    }
    const scrollToHash = () => {
      cancelAnimationFrame(hashFrame)
      hashFrame = requestAnimationFrame(() => {
        const anchor = anchors.find(({ id }) => `#${id}` === location.hash)
        anchor?.scrollIntoView({ block: 'start', behavior: 'instant' })
        schedule()
      })
    }

    scrollToHash()
    window.addEventListener('hashchange', scrollToHash)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(scrollFrame)
      cancelAnimationFrame(hashFrame)
      window.removeEventListener('hashchange', scrollToHash)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [items])

  function jump(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = event.currentTarget
    const anchor = document.getElementById(link.hash.slice(1))
    if (!anchor) return

    event.preventDefault()
    const disclosure = link.closest('details')
    if (disclosure) disclosure.open = false
    if (location.hash !== link.hash) history.pushState(history.state, '', link.hash)
    anchor.focus({ preventScroll: true })
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    anchor.scrollIntoView({ block: 'start', behavior: reduced ? 'instant' : 'smooth' })
  }

  const links = (
    <ol className="demos-toc-links">
      {items.map(({ id, title }, index) => (
        <li key={id}>
          <a
            href={`#demo-${id}`}
            aria-current={id === activeId ? 'location' : undefined}
            onClick={jump}
          >
            <span aria-hidden>{String(index + 1).padStart(2, '0')}</span>
            {title}
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    <>
      <details className="demos-toc-mobile">
        <summary>デモ目次</summary>
        <nav aria-label="デモ目次">{links}</nav>
      </details>
      <aside className="demos-toc-rail">
        <nav className="demos-toc-desktop" aria-label="デモ目次">
          <p className="svc-toc-label">目次</p>
          {links}
        </nav>
      </aside>
    </>
  )
}
