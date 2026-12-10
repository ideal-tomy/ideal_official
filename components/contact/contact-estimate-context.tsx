'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ServiceId } from '@/data/services/service-links'

export type ContactEstimatePdfAttachment = {
  filename: string
  contentBase64: string
}

type ContactEstimateContextValue = {
  attachment: ContactEstimatePdfAttachment | null
  serviceIdOverride: ServiceId | null
  setEstimateAttachment: (
    attachment: ContactEstimatePdfAttachment | null,
    serviceId: ServiceId | null,
    messagePrefill: string | null,
  ) => void
  clearEstimateAttachment: () => void
  messagePrefillFromEstimate: string | null
  consumeMessagePrefill: () => string | null
  dialogOpen: boolean
  openEstimateDialog: () => void
  closeEstimateDialog: () => void
}

const ContactEstimateContext = createContext<ContactEstimateContextValue | null>(
  null,
)

export function ContactEstimateProvider({ children }: { children: ReactNode }) {
  const [attachment, setAttachment] = useState<ContactEstimatePdfAttachment | null>(
    null,
  )
  const [serviceIdOverride, setServiceIdOverride] = useState<ServiceId | null>(
    null,
  )
  const [messagePrefillFromEstimate, setMessagePrefill] = useState<string | null>(
    null,
  )
  const [dialogOpen, setDialogOpen] = useState(false)

  const setEstimateAttachment = useCallback(
    (
      next: ContactEstimatePdfAttachment | null,
      serviceId: ServiceId | null,
      messagePrefill: string | null,
    ) => {
      setAttachment(next)
      setServiceIdOverride(serviceId)
      setMessagePrefill(messagePrefill)
    },
    [],
  )

  const clearEstimateAttachment = useCallback(() => {
    setAttachment(null)
    setServiceIdOverride(null)
    setMessagePrefill(null)
  }, [])

  const consumeMessagePrefill = useCallback(() => {
    const value = messagePrefillFromEstimate
    setMessagePrefill(null)
    return value
  }, [messagePrefillFromEstimate])

  const value = useMemo(
    () => ({
      attachment,
      serviceIdOverride,
      setEstimateAttachment,
      clearEstimateAttachment,
      messagePrefillFromEstimate,
      consumeMessagePrefill,
      dialogOpen,
      openEstimateDialog: () => setDialogOpen(true),
      closeEstimateDialog: () => setDialogOpen(false),
    }),
    [
      attachment,
      serviceIdOverride,
      setEstimateAttachment,
      clearEstimateAttachment,
      messagePrefillFromEstimate,
      consumeMessagePrefill,
      dialogOpen,
    ],
  )

  return (
    <ContactEstimateContext.Provider value={value}>
      {children}
    </ContactEstimateContext.Provider>
  )
}

export function useContactEstimate() {
  const ctx = useContext(ContactEstimateContext)
  if (!ctx) {
    throw new Error('useContactEstimate must be used within ContactEstimateProvider')
  }
  return ctx
}