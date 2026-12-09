'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  servicesLpExamples,
  type ServicesLpExampleTab,
  type ServicesLpTabId,
} from '@/data/services/hub'
import { Eyebrow } from './ServicesLpParts'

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
          className="svc-story-panel"
          id="svc-story-panel"
          role="tabpanel"
          aria-labelledby={`svc-tab-${tab.id}`}
        >
          <div className="svc-story-rail-wrap">
            <div ref={railRef} className="svc-story-rail" aria-label="進め方の段">
              {tab.steps.map((item) => (
                <article key={item.label} className="svc-story-slide svc-win">
                  <div className="svc-win__bar">
                    <span>{item.label}</span>
                  </div>
                  <div className="svc-story-slide__body">
                    <ul className="svc-story-slide__list">
                      {item.rows.map((row, index) => (
                        <li
                          key={`${row.label}-${row.value}`}
                          className={`svc-story-slide__item${row.hit ? ' svc-story-slide__item--hit' : ''}`}
                        >
                          <span className="svc-story-slide__num">{index + 1}</span>
                          <span className="svc-story-slide__text">{row.value}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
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
    </section>
  )
}