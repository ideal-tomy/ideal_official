import Link from 'next/link'
import { LabSectionHead } from '@/components/lab/LabChrome'
import {
  DeclarationSection,
  MechanismSection,
  PhilosophyNav,
  PhilosophySection,
  RoadmapSection,
  StructureSection,
  ValueClogSection,
  VisionSection,
} from '@/components/philosophy'
import { labContact, labInstrument, labPhilosophyHead } from '@/data/lab/hub'

const sectionClass = 'scroll-mt-16 py-10 md:py-14'
const innerClass = 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'
const actionClass = 'mt-5 inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-lg px-6 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-auto'

export function LabPhilosophy() {
  return (
    <section
      id="philosophy"
      className="scroll-mt-16 pb-8 pt-5 md:pb-12 md:pt-9"
    >
      <div className={innerClass}>
        <div className="grid min-w-0 gap-y-4 lg:grid-cols-[11rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:gap-y-6 xl:grid-cols-[12rem_minmax(0,1fr)] xl:gap-x-12">
          <div className="lab-intro order-1 min-w-0 rounded-xl border border-[var(--lab-line)] px-4 py-5 sm:px-7 sm:py-7 lg:col-start-2 lg:row-start-1 lg:px-9 lg:py-8">
            <LabSectionHead
              as="h1"
              align="start"
              eyebrow={labPhilosophyHead.eyebrow}
              lines={labPhilosophyHead.lines}
              lead={labPhilosophyHead.lead}
            />
          </div>
          <div className="order-2 min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <PhilosophyNav />
          </div>
          <div className="order-3 min-w-0 lg:col-start-2 lg:row-start-2">
            <VisionSection />
            <ValueClogSection />
            <PhilosophySection />
            <MechanismSection />
            <StructureSection />
            <RoadmapSection />
            <DeclarationSection />
          </div>
        </div>
      </div>
    </section>
  )
}

export function LabInstrument() {
  return (
    <section id="instrument" className={`${sectionClass} lab-instrument`}>
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <LabSectionHead
          eyebrow={labInstrument.eyebrow}
          lines={labInstrument.lines}
          lead={labInstrument.lead}
        />
        <a
          href={labInstrument.href}
          className={`${actionClass} bg-[var(--lab-button)] text-white hover:bg-[var(--lab-button-hover)]`}
        >
          {labInstrument.cta}
        </a>
      </div>
    </section>
  )
}

export function LabContact() {
  return (
    <section className={`${sectionClass} bg-[var(--site-bg)]`}>
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="lab-heading text-[clamp(22px,5vw,30px)] font-extrabold leading-[1.4] text-[var(--site-fg)]">
          {labContact.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mx-auto mt-3 max-w-[38em] text-[0.9375rem] leading-[1.8] text-[var(--site-fg-muted)] md:text-base">
          {labContact.body}
        </p>
        <Link
          href={labContact.href}
          className={`${actionClass} border border-[var(--lab-accent)] text-[var(--lab-accent)] hover:bg-[var(--lab-selection)]`}
        >
          {labContact.cta}
        </Link>
      </div>
    </section>
  )
}
