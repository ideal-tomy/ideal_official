'use client'

import { useEffect, useState } from 'react'

const NAV_ITEMS = [
  { id: 'vision', label: 'はじめに' },
  { id: 'conflict', label: '問題と課題' },
  { id: 'value', label: '価値の再定義' },
  { id: 'mechanism', label: '基本設計' },
  { id: 'structure', label: '組織構造' },
  { id: 'path', label: 'ロードマップ' },
  { id: 'declaration', label: '新しい最適化' },
] as const

/**
 * 思想の目次。bar は狭い画面の横スクロール、rail は PC の右列。
 */
export function PhilosophyNav({ placement }: { placement: 'bar' | 'rail' }) {
  const [activeId, setActiveId] = useState<string>(NAV_ITEMS[0].id)

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    ) as HTMLElement[]

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.25, 0.5] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  if (placement === 'bar') {
    return (
      <nav
        aria-label="思想の目次"
        className="lab-toc-bar min-w-0"
      >
        <ul className="flex gap-1.5 overflow-x-auto">
          {NAV_ITEMS.map((item) => (
            <li key={item.id} className="flex-shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={activeId === item.id ? 'location' : undefined}
                className={`lab-toc-link ${activeId === item.id ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    )
  }

  return (
      <nav
        aria-label="思想の目次"
        className="lab-toc-rail hidden lg:block"
      >
        <p className="mb-2 px-2 text-xs font-bold text-[var(--site-fg-muted)]">
          目次
        </p>
        <ul className="space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={activeId === item.id ? 'location' : undefined}
                className={`lab-toc-link ${activeId === item.id ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-3 border-t border-[var(--site-border)] pt-2">
          <a
            href="/research/poc-instrument"
            className="lab-toc-link"
          >
            ← 計器に戻る
          </a>
        </div>
      </nav>
  )
}
