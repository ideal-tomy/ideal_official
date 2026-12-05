import { howWeWorkFlow } from '@/data/how-we-work'

function Phrases({ phrases }: { phrases: readonly string[] }) {
  return phrases.map((phrase) => <span className="hww-detail__phrase" key={phrase}>{phrase}</span>)
}

export function HowWeWorkFlowDetails() {
  const { details, steps } = howWeWorkFlow

  return (
    <section className="hww-inner hww-sec hww-steps" aria-labelledby="hww-steps-title">
      <h2 id="hww-steps-title" className="hww-sec-title">{details.title}</h2>
      <ol className="hww-details">
        {steps.map((step, index) => (
          <li key={step.id} className="hww-detail">
            <article id={step.id} tabIndex={-1} aria-labelledby={`${step.id}-title`}>
              <div className="hww-detail__band" aria-hidden="true">
                <span className="hww-detail__step">{index + 1}</span>
                <span className="hww-detail__icon" />
              </div>
              <div className="hww-detail__copy">
                <h3 id={`${step.id}-title`} className="hww-detail__head">
                  <span><Phrases phrases={step.nameLines} /></span>
                </h3>
                <ul className="hww-detail__body">
                  {step.lines.map((line) => <li key={line.join('')}><Phrases phrases={line} /></li>)}
                </ul>
                <p className="hww-detail__boundary">
                  {step.boundary.map((line) => (
                    <span key={line.join('')}><Phrases phrases={line} /></span>
                  ))}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
