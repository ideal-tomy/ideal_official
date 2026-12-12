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
 * 思想の目次 — デスクトップは sticky、モバイルは横スクロール
 */
export function PhilosophyNav() {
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

  return (
    <>
      {/* モバイル: 横スクロール目次 */}
      <nav
        aria-label="思想の目次"
        className="min-w-0 border-y border-[var(--site-border)] bg-[var(--site-bg)] py-1 lg:hidden"
      >
        <ul className="flex gap-1.5 overflow-x-auto">
          {NAV_ITEMS.map((item) => (
            <li key={item.id} className="flex-shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={activeId === item.id ? 'location' : undefined}
                className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 ${
                  activeId === item.id
                    ? 'bg-[var(--lab-selection)] text-[var(--lab-accent)] font-bold'
                    : 'text-[var(--site-fg-muted)] hover:bg-[var(--site-bg-elevated)]'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* デスクトップ: サイドバー目次 */}
      <nav
        aria-label="思想の目次"
        className="sticky top-24 hidden self-start rounded-xl border border-[var(--site-border)] bg-[var(--site-bg-elevated)] p-3.5 lg:block"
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
                className={`block rounded-md px-2 py-2 text-sm leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 ${
                  activeId === item.id
                    ? 'bg-[var(--lab-selection)] font-bold text-[var(--lab-accent)]'
                    : 'text-[var(--site-fg-muted)] hover:bg-[var(--lab-selection)] hover:text-[var(--site-fg)]'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-3 border-t border-[var(--site-border)] pt-2">
          <a
            href="/research/poc-instrument"
            className="block rounded-md px-2 py-2 text-sm font-bold text-[var(--lab-accent)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-1"
          >
            技術提案を見る →
          </a>
        </div>
      </nav>
    </>
  )
}
