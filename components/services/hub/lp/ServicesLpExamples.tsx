'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  servicesLpExamples,
  type ServicesLpExampleTab,
  type ServicesLpTabId,
} from '@/data/services/hub'
import { Eyebrow, LpHeading } from './ServicesLpParts'

const tabs: readonly ServicesLpExampleTab[] = servicesLpExamples.tabs

const HASH_TO_TAB: Record<string, ServicesLpTabId> = {
  web: 'web',
  app: 'app',
  ai: 'ai',
  'build-web': 'web',
  'build-app': 'app',
  'build-ai': 'ai',
}

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

export function ServicesLpExamples() {
  const [tabId, setTabId] = useState<ServicesLpTabId>('web')
  const storyRef = useRef<HTMLDivElement>(null)
  const railRef = useRef<HTMLDivElement>(null)

  const syncFromHash = useCallback((scroll: boolean) => {
    const id = HASH_TO_TAB[window.location.hash.replace(/^#/, '')]
    if (!id) return
    setTabId(id)
    if (scroll) {
      document.getElementById('examples')?.scrollIntoView({ block: 'start' })
    }
  }, [])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => syncFromHash(false))
    const onHashChange = () => syncFromHash(true)
    window.addEventListener('hashchange', onHashChange)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [syncFromHash])

  useEffect(() => {
    railRef.current?.scrollTo({ left: 0, behavior: 'auto' })
  }, [tabId])

  const tab = tabs.find((t) => t.id === tabId) ?? tabs[0]!

  const chooseTab = (id: ServicesLpTabId) => {
    setTabId(id)
    window.history.replaceState(null, '', `#${id}`)
  }

  const scrollToRoi = () => {
    document.getElementById('roi')?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })
  }

  return (
    <section id="examples" className="svc-w svc-sec svc-examples">
      <div className="svc-wrap">
        <Eyebrow>{servicesLpExamples.eyebrow}</Eyebrow>
        <LpHeading lines={servicesLpExamples.heading} />

        <div className="svc-tabs" role="tablist" aria-label="開発の種類">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`svc-tab-${t.id}`}
              aria-selected={t.id === tabId}
              aria-controls="svc-story-panel"
              className="svc-tab"
              onClick={() => chooseTab(t.id)}
            >
              <small>{t.service}</small>
              {t.label}
            </button>
          ))}
        </div>

        <div
          ref={storyRef}
          className="svc-win svc-story-win"
          id="svc-story-panel"
          role="tabpanel"
          aria-labelledby={`svc-tab-${tab.id}`}
        >
          <div className="svc-win__bar">
            <span>{servicesLpExamples.panelBar}</span>
          </div>

          <div className="svc-story">
            <div className="svc-story-rail-wrap">
              <div ref={railRef} className="svc-story-rail" aria-label="進め方の段">
                {tab.steps.map((item) => (
                  <article key={item.label} className="svc-story-slide">
                    <h4 className="svc-story-slide__label">{item.label}</h4>
                    <p className="svc-story-slide__example">{item.docTitle}</p>
                    <ol className="svc-story-slide__list">
                      {item.rows.map((row) => (
                        <li
                          key={`${row.label}-${row.value}`}
                          className={row.hit ? 'svc-story-slide__list-hit' : undefined}
                        >
                          {row.value}
                        </li>
                      ))}
                    </ol>
                  </article>
                ))}
              </div>
            </div>

            <div className="svc-story-foot">
              <button type="button" className="svc-btn" onClick={scrollToRoi}>
                {servicesLpExamples.lastLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}