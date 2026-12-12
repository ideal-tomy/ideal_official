import { ReactNode } from 'react'

interface PhilosophySectionShellProps {
  id: string
  label: string
  title: string
  children: ReactNode
  className?: string
}

/** セクション共通ラッパー — 余白・見出し階層・スクロール位置を統一 */
export function PhilosophySectionShell({
  id,
  label,
  title,
  children,
  className = '',
}: PhilosophySectionShellProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 border-b border-[var(--site-border)] py-8 first:pt-2 last:border-b-0 md:py-12 md:first:pt-3 lg:scroll-mt-28 ${className}`}
    >
      {label !== title && (
        <p className="mb-2 text-xs font-bold tracking-[0.06em] text-[var(--lab-accent)]">
          {label}
        </p>
      )}
      <h2 className="lab-heading mb-4 max-w-[28ch] text-[clamp(22px,4.6vw,32px)] font-extrabold leading-[1.4] text-[var(--site-fg)] md:mb-6">
        {title}
      </h2>
      {children}
    </section>
  )
}

interface PhilosophySubheadingProps {
  children: ReactNode
  className?: string
}

/** セクション内の小見出し */
export function PhilosophySubheading({ children, className = '' }: PhilosophySubheadingProps) {
  return (
    <h3
      className={`lab-heading mb-3 mt-7 text-lg font-bold leading-[1.45] text-[var(--site-fg)] sm:mt-9 sm:text-xl ${className}`}
    >
      {children}
    </h3>
  )
}

interface PhilosophyProseProps {
  children: ReactNode
  className?: string
  narrow?: boolean
}

/** 本文 — 読みやすい行長・行間・色コントラスト */
export function PhilosophyProse({
  children,
  className = '',
  narrow = true,
}: PhilosophyProseProps) {
  return (
    <div
      className={`philosophy-prose space-y-3.5 text-base leading-[1.8] text-[var(--site-fg-muted)] sm:space-y-4 sm:text-[17px] ${narrow ? 'max-w-[40em]' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

interface PhilosophyLeadProps {
  children: ReactNode
}

/** リード文 — セクション内のキーメッセージ */
export function PhilosophyLead({ children }: PhilosophyLeadProps) {
  return (
    <p className="max-w-[38em] text-lg font-bold leading-[1.65] text-[var(--site-fg)] sm:text-xl">
      {children}
    </p>
  )
}

interface PhilosophyCalloutProps {
  children: ReactNode
  className?: string
}

/** ハイライトボックス — 重要な概念のまとめ */
export function PhilosophyCallout({ children, className = '' }: PhilosophyCalloutProps) {
  return (
    <div
      className={`max-w-[40em] space-y-4 rounded-lg border border-[var(--lab-line)] bg-[var(--site-bg-elevated)] p-4 sm:p-6 ${className}`}
    >
      {children}
    </div>
  )
}

interface PhilosophyQuoteProps {
  children: ReactNode
}

/** 引用・キーフレーズ */
export function PhilosophyQuote({ children }: PhilosophyQuoteProps) {
  return (
    <blockquote className="my-6 max-w-[40em] rounded-lg border border-[var(--lab-line)] bg-[var(--lab-selection)] px-4 py-4 sm:px-6">
      <p className="text-base font-semibold leading-[1.7] text-[var(--site-fg)] sm:text-lg">
        {children}
      </p>
    </blockquote>
  )
}

interface PhilosophyHighlightProps {
  children: ReactNode
  className?: string
}

/** 本文中の強調ブロック */
export function PhilosophyHighlight({ children, className = '' }: PhilosophyHighlightProps) {
  return (
    <div
      className={`max-w-[40em] space-y-3 rounded-lg border border-[var(--lab-line)] bg-[var(--site-bg-elevated)] p-4 sm:p-5 ${className}`}
    >
      {children}
    </div>
  )
}

interface PhilosophyEmphasisProps {
  children: ReactNode
  className?: string
}

/** 段落内の強調結論 */
export function PhilosophyEmphasis({ children, className = '' }: PhilosophyEmphasisProps) {
  return (
    <p className={`max-w-3xl text-base sm:text-lg font-semibold text-[var(--site-fg)] leading-relaxed ${className}`}>
      {children}
    </p>
  )
}

/** フル幅コンテンツ（カード・図解など） */
export function PhilosophyWideContent({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`mt-6 md:mt-8 ${className}`}>{children}</div>
}
