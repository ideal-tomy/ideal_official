/** LAB の各セクション見出し。見出しは行の配列で持ち、意味の切れ目だけで改行する */
export function LabSectionHead({
  eyebrow,
  lines,
  lead,
  align = 'center',
  as = 'h2',
}: {
  eyebrow: string
  lines: readonly string[]
  lead?: string
  align?: 'center' | 'start'
  as?: 'h1' | 'h2'
}) {
  const Title = as
  const start = align === 'start'

  return (
    <header className={start ? 'max-w-3xl' : 'mx-auto max-w-3xl text-center'}>
      <p
        className={`flex items-center gap-2.5 text-xs font-bold tracking-[0.08em] text-[var(--lab-accent)] before:h-px before:w-5 before:shrink-0 before:bg-current ${
          start
            ? ''
            : 'justify-center after:h-px after:w-6 after:shrink-0 after:bg-current'
        }`}
      >
        {eyebrow}
      </p>
      <Title
        className={`lab-heading font-extrabold text-[var(--site-fg)] ${
          as === 'h1'
            ? 'mt-2.5 text-[clamp(24px,6.4vw,40px)] leading-[1.38]'
            : 'mt-2.5 text-[clamp(22px,5vw,32px)] leading-[1.4]'
        }`}
      >
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </Title>
      {lead && (
        <p className={`mt-3 max-w-[38em] text-[0.9375rem] leading-[1.8] text-[var(--site-fg-muted)] md:text-base ${start ? '' : 'mx-auto'}`}>
          {lead}
        </p>
      )}
    </header>
  )
}
