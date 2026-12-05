'use client'

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { howWeWorkFlow } from '@/data/how-we-work'

const { steps } = howWeWorkFlow
const desktopQuery = '(min-width: 1100px)'

function scrollToStep(target: HTMLElement, moveFocus: boolean) {
  if (moveFocus) target.focus({ preventScroll: true })
  const smooth = moveFocus && !matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' })
}

export function HowWeWorkFlowNavigation() {
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>()
  const pendingTarget = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const desktop = matchMedia(desktopQuery)
    const targets = steps
      .map(({ id }) => document.getElementById(id))
      .filter((target): target is HTMLElement => target !== null)
    let trackingFrame = 0
    let hashFrame = 0

    const track = () => {
      trackingFrame = 0
      const line = Math.max(104, Math.min(164, window.innerHeight * 0.25))
      const inView = targets.filter((target) => {
        const { top, bottom } = target.getBoundingClientRect()
        return top <= line && bottom > line
      })
      const current = inView.find(({ id }) => `#${id}` === location.hash) ?? inView[0]
      setActiveId(current?.id)
    }
    const scheduleTrack = () => {
      if (!trackingFrame) trackingFrame = requestAnimationFrame(track)
    }
    const syncHash = () => {
      cancelAnimationFrame(hashFrame)
      hashFrame = requestAnimationFrame(() => {
        const target = location.hash === '#roi'
          ? document.getElementById('roi')
          : targets.find(({ id }) => `#${id}` === location.hash)
        if (target) scrollToStep(target, false)
        scheduleTrack()
      })
    }
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false)
    }

    syncHash()
    desktop.addEventListener('change', closeOnDesktop)
    window.addEventListener('scroll', scheduleTrack, { passive: true })
    window.addEventListener('resize', scheduleTrack)
    window.addEventListener('hashchange', syncHash)
    return () => {
      cancelAnimationFrame(trackingFrame)
      cancelAnimationFrame(hashFrame)
      desktop.removeEventListener('change', closeOnDesktop)
      window.removeEventListener('scroll', scheduleTrack)
      window.removeEventListener('resize', scheduleTrack)
      window.removeEventListener('hashchange', syncHash)
    }
  }, [])

  useEffect(() => {
    const target = pendingTarget.current
    if (open || !target) return
    const frame = requestAnimationFrame(() => {
      pendingTarget.current = null
      scrollToStep(target, true)
    })
    return () => cancelAnimationFrame(frame)
  }, [open])

  function jump(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const target = document.getElementById(id)
    if (!target) return

    event.preventDefault()
    const hash = `#${id}`
    if (location.hash !== hash) history.pushState(history.state, '', hash)
    if (open) {
      pendingTarget.current = target
      setOpen(false)
    } else {
      scrollToStep(target, true)
      setActiveId(id)
    }
  }

  function renderSteps(showDetails: boolean) {
    return (
      <ol className="hww-flow-links">
        {steps.map((step, index) => (
          <li key={step.id}>
            <a
              href={`#${step.id}`}
              aria-current={activeId === step.id ? 'location' : undefined}
              onClick={(event) => jump(event, step.id)}
            >
              <span className="hww-flow-number" aria-hidden="true">{index + 1}</span>
              <span>
                <strong>{step.name}</strong>
                {showDetails && <small>{step.boundary.flat().join('')}</small>}
              </span>
            </a>
          </li>
        ))}
      </ol>
    )
  }

  return (
    <>
      <aside className="hww-flow-rail">
        <nav aria-label="相談から契約、その後まで">
          <p className="hww-flow-label">相談から契約、その後まで</p>
          {renderSteps(false)}
        </nav>
      </aside>
      <button
        type="button"
        className="hww-flow-toggle"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        契約の流れ
      </button>
      <Dialog open={open} onClose={setOpen} className="hww-flow-dialog">
        <DialogBackdrop className="hww-flow-backdrop" />
        <div className="hww-flow-overlay">
          <DialogPanel className="hww-flow-panel">
            <header className="hww-flow-panel-header">
              <DialogTitle>契約の流れ</DialogTitle>
              <button type="button" data-autofocus onClick={() => setOpen(false)}>閉じる</button>
            </header>
            <nav aria-label="契約の流れのステップ" className="hww-flow-panel-scroll">
              {renderSteps(true)}
            </nav>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  )
}
