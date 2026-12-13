'use client'

import { useEffect, useRef } from 'react'

const SRC = '/research/poc-instrument/index.html?embed=1'

/** 計器本体は静的HTMLのまま、サイト共通のヘッダーとフッターの間に載せる */
export function InstrumentEmbed() {
  const ref = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const iframe = ref.current
    if (!iframe) return

    let observer: ResizeObserver | null = null

    const fit = () => {
      const doc = iframe.contentDocument
      if (!doc) return
      iframe.style.height = `${doc.documentElement.scrollHeight}px`
    }

    const scrollToHash = () => {
      const hash = window.location.hash
      const doc = iframe.contentDocument
      if (!hash || !doc) return
      const el = doc.querySelector(hash)
      if (!(el instanceof HTMLElement)) return
      const top = iframe.offsetTop + el.offsetTop - 56
      window.scrollTo({ top, behavior: 'auto' })
    }

    const onLoad = () => {
      fit()
      scrollToHash()
      const doc = iframe.contentDocument
      if (!doc) return
      observer?.disconnect()
      observer = new ResizeObserver(fit)
      observer.observe(doc.documentElement)
    }

    iframe.addEventListener('load', onLoad)
    window.addEventListener('hashchange', scrollToHash)
    return () => {
      iframe.removeEventListener('load', onLoad)
      window.removeEventListener('hashchange', scrollToHash)
      observer?.disconnect()
    }
  }, [])

  return (
    <iframe
      ref={ref}
      title="正直さの物理法則"
      src={SRC}
      scrolling="no"
      className="block w-full min-h-screen border-0 bg-[#0F1117]"
    />
  )
}
