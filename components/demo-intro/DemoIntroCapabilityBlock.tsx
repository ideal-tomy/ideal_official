'use client'

import { useState } from 'react'
import type { DemoIntroAppStoreView } from '@/data/demo-intro/stories'

type Props = {
  view: DemoIntroAppStoreView
  demoHref: string
  ctaLabel: string
}

function Lines({ lines }: { lines: string[] }) {
  return lines.map((line) => (
    <span key={line} className="block break-keep">
      {line}
    </span>
  ))
}

/** code_artifact.html 準拠の「このデモでできること」補助ブロック（縦並びSTEPは別の横スクロール棚） */
export function DemoIntroCapabilityBlock({ view, demoHref, ctaLabel }: Props) {
  const [guideOpen, setGuideOpen] = useState(false)

  return (
    <section aria-labelledby="demo-capability-title" className="bg-[var(--df-bg)] py-10 md:py-12">
      <div className="mx-auto w-[min(100%-40px,760px)] space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-bold text-[var(--df-primary)]">{view.changeEyebrow}</p>
          <h2
            id="demo-capability-title"
            className="break-keep text-[clamp(22px,4.5vw,32px)] font-extrabold leading-[1.35] tracking-tight text-[var(--df-text)]"
          >
            <Lines lines={view.changeTitle} />
          </h2>
        </header>

        {view.tipTitle ? (
          <aside className="space-y-1 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 dark:border-amber-800/50 dark:bg-amber-950/30">
            <div className="flex items-center gap-1.5 text-[13px] font-bold text-amber-900 dark:text-amber-200">
              <svg className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
              </svg>
              <span>{view.tipTitle}</span>
            </div>
            {view.tipLead ? (
              <p className="text-[17px] font-extrabold leading-snug text-[var(--df-text)]">{view.tipLead}</p>
            ) : null}
            {view.tipNote ? (
              <p className="text-xs leading-relaxed text-[var(--site-fg-muted)]">{view.tipNote}</p>
            ) : null}
          </aside>
        ) : null}

        <div className="space-y-3 pt-1">
          <a
            href={demoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full flex-col items-center justify-center gap-0.5 rounded-xl bg-gradient-to-b from-[var(--df-primary)] to-[color-mix(in_srgb,var(--df-primary)_88%,#000)] px-5 py-3.5 text-center text-[var(--df-on-primary)] shadow-sm transition-shadow hover:shadow-md"
          >
            <span className="inline-flex items-center gap-1.5 text-[17px] font-bold tracking-wide">
              {ctaLabel}
              <span aria-hidden>↗</span>
            </span>
            {view.ctaSubtext ? (
              <span className="text-xs font-medium text-[color-mix(in_srgb,var(--df-on-primary)_75%,transparent)]">
                {view.ctaSubtext}
              </span>
            ) : null}
            <span className="sr-only">（別タブで開きます）</span>
          </a>

          {view.guideSteps?.length ? (
            <div>
              <button
                type="button"
                aria-expanded={guideOpen}
                aria-controls="demo-capability-guide"
                onClick={() => setGuideOpen((v) => !v)}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--site-border)] bg-[var(--df-bg-card)] px-5 py-3.5 text-[15px] font-bold text-[var(--df-text)] transition-colors hover:border-[var(--df-primary)] md:hidden"
              >
                <span>{view.guideToggleLabel ?? '詳しい操作手順を見る'}</span>
                <svg
                  className={`h-4 w-4 shrink-0 text-[var(--site-fg-muted)] transition-transform ${guideOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                id="demo-capability-guide"
                className={`grid transition-[grid-template-rows] duration-[250ms] ease-out md:grid-rows-[1fr] ${guideOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
              >
                <div className="overflow-hidden">
                  <div className="mt-2 space-y-3 rounded-xl border border-[var(--site-border)] bg-[var(--df-bg-card)] p-4 sm:p-5">
                    {view.guideHeading ? (
                      <p className="border-b border-[var(--site-border)] pb-2 text-[13px] font-bold text-[var(--df-text)]">
                        {view.guideHeading}
                      </p>
                    ) : null}
                    <ol className="space-y-2.5 text-[13px] leading-relaxed text-[var(--site-fg)]/85">
                      {view.guideSteps.map((item, index) => (
                        <li key={item.title} className="flex items-start gap-2.5">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--df-primary)_35%,var(--site-border))] bg-[color-mix(in_srgb,var(--df-primary)_8%,var(--df-bg))] text-[11px] font-bold tabular-nums text-[var(--df-primary)]">
                            {index + 1}
                          </span>
                          <div className="min-w-0 break-keep">
                            <strong className="text-[var(--df-text)]">{item.title}：</strong>
                            {item.body}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}