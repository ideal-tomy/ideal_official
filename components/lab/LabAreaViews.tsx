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
const innerClass = 'site-frame px-4 sm:px-6 lg:px-8'

export function LabPhilosophy() {
  return (
    <section
      id="philosophy"
      className="lab-philosophy scroll-mt-16 pb-8 pt-5 md:pb-12 md:pt-9"
    >
      <div className={innerClass}>
        <p className="lab-related">
          <a href="/research/poc-instrument">← 計器に戻る</a>
        </p>
        <div className="lab-intro min-w-0">
          <LabSectionHead
            as="h1"
            align="start"
            eyebrow={labPhilosophyHead.eyebrow}
            lines={labPhilosophyHead.lines}
            lead={labPhilosophyHead.lead}
          />
        </div>
        <div className="mt-4">
          <PhilosophyNav placement="bar" />
        </div>
        <div className="mt-6 min-w-0">
          <VisionSection />
          <ValueClogSection />
          <PhilosophySection />
          <MechanismSection />
          <StructureSection />
          <RoadmapSection />
          <DeclarationSection />
        </div>
      </div>
      <div className="lab-toc">
        <PhilosophyNav placement="rail" />
      </div>
    </section>
  )
}

export function LabInstrument() {
  return (
    <section id="instrument" className={`${sectionClass} lab-instrument`}>
      <div className="site-frame px-4 sm:px-6 lg:px-8">
        <LabSectionHead
          align="start"
          eyebrow={labInstrument.eyebrow}
          lines={labInstrument.lines}
          lead={labInstrument.lead}
        />
        <p className="lab-related">
          <a href={labInstrument.href}>関連：{labInstrument.cta} →</a>
        </p>
      </div>
    </section>
  )
}

export function LabContact() {
  return (
    <section className={sectionClass}>
      <div className="site-frame px-4 sm:px-6 lg:px-8">
        <h2 className="lab-h2">
          {labContact.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="lab-prose">{labContact.body}</p>
        <p className="lab-related">
          <Link href={labContact.href}>関連：{labContact.cta} →</Link>
        </p>
      </div>
    </section>
  )
}
