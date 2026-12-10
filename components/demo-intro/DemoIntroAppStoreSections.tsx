'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { DemoIntroAppStoreView } from '@/data/demo-intro/stories'

const sectionTitle =
  'break-keep text-[clamp(20px,5vw,30px)] font-black leading-[1.45] text-[var(--df-text)]'

const eyebrowClass = 'text-sm font-bold text-[var(--df-primary)]'

function Lines({ lines }: { lines: string[] }) {
  return lines.map((line) => (
    <span key={line} className="block break-keep">
      {line}
    </span>
  ))
}

function CheckMark() {
  return (
    <span
      aria-hidden
      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-amber-400 text-slate-900 dark:bg-amber-500 dark:text-slate-950"
    >
      <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5l3.5 3.5 7.5-8" />
      </svg>
    </span>
  )
}

type AudienceBandProps = {
  view: DemoIntroAppStoreView
  demoHref: string
  ctaLabel: string
}

/** 左に6つのチェック、右に重なった画面と役割タブ */
export function DemoIntroAudienceBand({ view, demoHref, ctaLabel }: AudienceBandProps) {
  const chips = view.backgroundAudienceChips?.length
    ? view.backgroundAudienceChips
    : [view.backgroundAudience]
  const checks = [
    ...view.backgroundProblems.map((body) => ({ key: body, title: '', body })),
    ...(view.closingReflectionItems ?? []).map((item) => ({
      key: item.title,
      title: item.title,
      body: item.body,
    })),
  ]

  return (
    <section aria-labelledby="demo-intro-business-fit" className="min-w-0 py-10 md:py-16">
      <div className="grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <h2 id="demo-intro-business-fit" className={sectionTitle}>
            {view.backgroundTitle}
          </h2>
          <ul className="mt-8 space-y-5 md:space-y-7" aria-label="こんな業務で使える場面">
            {checks.map((item) => (
              <li key={item.key} className="flex min-w-0 items-start gap-3.5">
                <CheckMark />
                <p className="min-w-0 text-sm leading-[1.75] text-[var(--df-text)] md:text-[15px]">
                  {item.title ? <span className="font-bold">{item.title}。 </span> : null}
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex w-full min-w-0 flex-col items-center">
          {view.audienceImage ? (
            <div className="w-full min-w-0 max-w-[520px]">
              <Image
                src={view.audienceImage.src}
                alt={view.audienceImage.alt}
                width={view.audienceImage.width}
                height={view.audienceImage.height}
                unoptimized
                className="h-auto w-full max-w-full"
              />
            </div>
          ) : null}

          <ul
            className="mt-7 flex w-full max-w-full flex-wrap justify-center gap-2"
            aria-label="関連する業務"
          >
            {chips.map((chip) => (
              <li key={chip}>
                <span className="inline-block break-keep rounded-full bg-amber-400 px-4 py-2 text-[13px] font-bold text-slate-900 shadow-sm dark:bg-amber-500 dark:text-slate-950">
                  {chip}
                </span>
              </li>
            ))}
          </ul>

          <a
            href={demoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-full max-w-full items-center justify-center gap-2 rounded-full bg-[var(--df-text)] px-6 py-4 text-center text-[15px] font-bold tracking-wide text-[var(--df-bg)] shadow-[0_10px_24px_rgba(26,26,46,0.18)] lg:max-w-[22rem]"
          >
            {ctaLabel}
            <span aria-hidden>↗</span>
            <span className="sr-only">（別タブで開きます）</span>
          </a>
        </div>
      </div>
    </section>
  )
}

type ClosingProps = {
  view: DemoIntroAppStoreView
  demoHref: string
  ctaLabel: string
}

export function DemoIntroClosingSection({ view, demoHref, ctaLabel }: ClosingProps) {
  const [detailOpen, setDetailOpen] = useState(false)
  const reflectionItems = view.closingReflectionItems ?? []

  return (
    <section
      aria-labelledby="demo-intro-closing"
      className="mt-10 rounded-3xl border border-[var(--site-border)] bg-[var(--df-bg-blue)] px-6 py-8 md:mt-12 md:px-10 md:py-10"
    >
      <p className={eyebrowClass}>{view.closingEyebrow}</p>
      <h2 id="demo-intro-closing" className={`mt-2 ${sectionTitle}`}>
        <Lines lines={view.closingTitleLines} />
      </h2>
      <div className="mt-3 space-y-1 text-sm leading-relaxed text-[var(--site-fg)]/85 md:text-base">
        {view.closingBodyLines.map((line) => (
          <p key={line} className="break-keep">
            {line}
          </p>
        ))}
      </div>

      {reflectionItems.length ? (
        <ul className="mt-6 space-y-3">
          {reflectionItems.map((item, index) => (
            <li
              key={item.title}
              className="flex gap-3 rounded-xl border border-[var(--site-border)] bg-[var(--df-bg)] p-4"
            >
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--df-primary)_35%,var(--site-border))] bg-[color-mix(in_srgb,var(--df-primary)_8%,var(--df-bg))] text-[11px] font-bold tabular-nums text-[var(--df-primary)]">
                {index + 1}
              </span>
              <div className="min-w-0 break-keep">
                <p className="text-sm font-bold text-[var(--df-text)]">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--site-fg)]/85">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-6">
        <a
          href={demoHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full flex-col items-center justify-center gap-0.5 rounded-xl bg-gradient-to-b from-[var(--df-primary)] to-[color-mix(in_srgb,var(--df-primary)_88%,#000)] px-5 py-3.5 text-center text-[var(--df-on-primary)] shadow-sm transition-shadow hover:shadow-md md:inline-flex md:w-auto md:min-w-[16rem]"
        >
          <span className="inline-flex items-center gap-1.5 text-[17px] font-bold tracking-wide">
            {ctaLabel}
            <span aria-hidden>↗</span>
          </span>
          <span className="sr-only">（別タブで開きます）</span>
        </a>
      </div>

      <div className="mt-4">
        <button
          type="button"
          aria-expanded={detailOpen}
          aria-controls="demo-intro-closing-detail"
          onClick={() => setDetailOpen((v) => !v)}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--site-border)] bg-[var(--df-bg)] px-5 py-3.5 text-[15px] font-bold text-[var(--df-text)] transition-colors hover:border-[var(--df-primary)]"
        >
          <span>{view.closingDetailTitle}</span>
          <svg
            className={`h-4 w-4 shrink-0 text-[var(--site-fg-muted)] transition-transform ${detailOpen ? 'rotate-180' : ''}`}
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
          id="demo-intro-closing-detail"
          className={`grid transition-[grid-template-rows] duration-[250ms] ease-out ${detailOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
        >
          <div className="overflow-hidden">
            <div className="mt-2 space-y-3 rounded-xl border border-[var(--site-border)] bg-[var(--df-bg)] p-4 text-sm leading-relaxed text-[var(--site-fg)]/85 sm:p-5">
              <p className="break-keep">{view.closingDetailBody}</p>
              <a
                href={demoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-bold text-[var(--df-primary)] underline underline-offset-4 hover:text-[var(--df-primary-hover)]"
              >
                {view.closingDetailLinkLabel}
                <span aria-hidden>↗</span>
                <span className="sr-only">（別タブで開きます）</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
