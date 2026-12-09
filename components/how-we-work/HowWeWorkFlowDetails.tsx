import { howWeWorkFlow } from '@/data/how-we-work'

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
                  {step.nameParts ? (
                    <span>
                      {step.nameParts.map((part) => <span className="hww-detail__title-part" key={part}>{part}</span>)}
                    </span>
                  ) : step.name}
                </h3>
                <p className="hww-detail__body">{step.body}</p>
                <p className="hww-detail__boundary">{step.boundary}</p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
