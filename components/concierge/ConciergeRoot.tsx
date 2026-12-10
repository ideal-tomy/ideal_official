'use client'

import { usePathname } from 'next/navigation'
import { ConciergeFab } from './ConciergeFab'
import { ConciergePanel } from './ConciergePanel'
import { GuideConciergeFlow } from './GuideConciergeFlow'
import { WelcomeConcierge } from './WelcomeConcierge'
import { useConcierge } from './concierge-context'

export function ConciergeRoot() {
  const pathname = usePathname()
  const {
    open,
    setOpen,
    pageContext,
    flowSessionNonce,
    openConcierge,
    footerGreetingVisible,
    welcomeVisible,
  } = useConcierge()

  const showPageGuide = pathname !== '/contact'
  const showFab = showPageGuide && !open && !footerGreetingVisible && !welcomeVisible

  return (
    <>
      {showPageGuide && <WelcomeConcierge />}
      <ConciergeFab
        enabled={showFab}
        onClick={() => openConcierge()}
      />
      <ConciergePanel
        open={open}
        onClose={() => setOpen(false)}
        title="サイト案内"
        contextLabel={pageContext?.label}
      >
        <GuideConciergeFlow
          key={flowSessionNonce}
          pageContext={pageContext}
          onRequestClose={() => setOpen(false)}
        />
      </ConciergePanel>
    </>
  )
}
