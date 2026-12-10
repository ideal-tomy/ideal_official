'use client'

import { Suspense } from 'react'
import { ContactForm } from './ContactForm'

function ContactFormFallback() {
  return (
    <div aria-hidden className="space-y-5 motion-safe:animate-pulse">
      <div className="h-[76px] rounded-lg bg-[var(--s-mist)]" />
      <div className="h-[76px] rounded-lg bg-[var(--s-mist)]" />
      <div className="h-[76px] rounded-lg bg-[var(--s-mist)]" />
      <div className="h-48 rounded-lg bg-[var(--s-mist)]" />
    </div>
  )
}

export function ContactFormWrapper() {
  return (
    <Suspense fallback={<ContactFormFallback />}>
      <ContactForm />
    </Suspense>
  )
}
