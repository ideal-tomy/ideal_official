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
  const title = lines.map((line) => (
    <span key={line} className="block">
      {line}
    </span>
  ))

  if (as === 'h1') {
    return (
      <header className="lab-opening">
        <p className="lab-kicker">{eyebrow}</p>
        <h1 className="lab-h1">{title}</h1>
        {lead && (
          <div className="lab-abstract">
            <p>
              {lead.split(/(?<=[。、])/).map((part, index) => (
                <span key={part}>
                  {index > 0 && <br className="lab-br-narrow" />}
                  {part}
                </span>
              ))}
            </p>
          </div>
        )}
      </header>
    )
  }

  return (
    <header className={start ? 'lab-opening' : 'lab-opening is-center'}>
      <p className="lab-kicker">{eyebrow}</p>
      <Title className="lab-h2">{title}</Title>
      {lead && <p className="lab-prose">{lead}</p>}
    </header>
  )
}
