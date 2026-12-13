import { ReactNode } from 'react'

export function PhilosophyOpenList({
  items,
}: {
  items: { id?: string; title: ReactNode; content: ReactNode }[]
}) {
  return (
    <div className="lab-open">
      {items.map((item) => (
        <section key={item.id ?? String(item.title)} className="lab-open-item">
          <h3 className="lab-h3">{item.title}</h3>
          <div className="lab-prose">{item.content}</div>
        </section>
      ))}
    </div>
  )
}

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
    <section id={id} className={`lab-section scroll-mt-28 ${className}`}>
      {label !== title && <p className="lab-kicker">{label}</p>}
      <h2 className="lab-h2">{title}</h2>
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
    <h3 className={`lab-h3 ${className}`}>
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
    <div className={`lab-prose ${narrow ? '' : 'lab-prose-full'} ${className}`}>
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
    <p className="lab-lead">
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
    <div className={`lab-indent ${className}`}>
      {children}
    </div>
  )
}

interface PhilosophyQuoteProps {
  children: ReactNode
  className?: string
}

/** 核心の一文。上下の墨線だけで抜く */
export function PhilosophyPullQuote({ children, className = '' }: PhilosophyQuoteProps) {
  return (
    <blockquote className={`lab-pull${className ? ` ${className}` : ''}`}>
      <p>{children}</p>
    </blockquote>
  )
}

/** 引用・キーフレーズ */
export function PhilosophyQuote({ children }: PhilosophyQuoteProps) {
  return (
    <blockquote className="lab-quote">
      <p>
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
    <div className={`lab-indent ${className}`}>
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
    <p className={`lab-emphasis ${className}`}>
      {children}
    </p>
  )
}

/** カード群を、項目名と解説の定義リストにする */
export function PhilosophyTermList({
  items,
  caption,
}: {
  items: { title: string; description?: string; modalTitle?: string; modalContent?: ReactNode }[]
  caption: string
}) {
  if (caption.startsWith('表')) {
    return (
      <figure className="lab-fig">
        <table className="lab-table">
          <thead>
            <tr>
              <th scope="col">条件</th>
              <th scope="col">内容</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.title}>
                <th scope="row">{item.title}</th>
                <td>
                  {item.description ? <p>{item.description}</p> : null}
                  {item.modalTitle ? <p>{item.modalTitle}</p> : null}
                  {item.modalContent}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <figcaption className="lab-caption">{caption}</figcaption>
      </figure>
    )
  }

  return (
    <figure className="lab-fig">
      <dl className="lab-dl">
        {items.map((item) => (
          <div key={item.title}>
            <dt>{item.title}</dt>
            <dd>
              {item.description ? <p>{item.description}</p> : null}
              {item.modalTitle ? <p>{item.modalTitle}</p> : null}
              {item.modalContent}
            </dd>
          </div>
        ))}
      </dl>
      <figcaption className="lab-caption">{caption}</figcaption>
    </figure>
  )
}

/** フル幅コンテンツ（図・表） */
export function PhilosophyWideContent({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`lab-break ${className}`}>{children}</div>
}
