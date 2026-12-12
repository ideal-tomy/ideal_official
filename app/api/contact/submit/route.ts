import { NextResponse } from 'next/server'
import {
  handleContactRequest,
  isContactWebhookDeliveryAccepted,
} from '@/lib/contact/handle-contact'
import type { ContactWebhookPayload } from '@/lib/contact/handle-contact'
import { limitContactRequest } from '@/lib/contact/rate-limit'
import { verifyTurnstileToken } from '@/lib/contact/turnstile'

export const runtime = 'nodejs'

function isContactDeliveryConfigured(): boolean {
  return Boolean(process.env.CONTACT_WEBHOOK_URL?.trim())
}

async function deliverContact(payload: ContactWebhookPayload): Promise<boolean> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim()
  if (!webhookUrl) return false

  const secret = process.env.CONTACT_WEBHOOK_SECRET?.trim()
  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(secret ? { Authorization: `Bearer ${secret}` } : {}),
    },
    body: JSON.stringify({
      ...payload,
      ...(secret ? { webhookSecret: secret } : {}),
    }),
    redirect: 'follow',
    signal: AbortSignal.timeout(25_000),
  })

  if (!res.ok) {
    console.error('[contact] webhook status', res.status)
    return false
  }

  const expectedAttachmentCount = payload.attachments?.length ?? 0
  const body = await res.json().catch(() => null)
  const accepted = isContactWebhookDeliveryAccepted(
    res.ok,
    body,
    expectedAttachmentCount,
  )
  if (!accepted) {
    const attached =
      body && typeof body === 'object'
        ? (body as { attached?: unknown }).attached
        : undefined
    console.error('[contact] webhook response rejected', {
      expectedAttachmentCount,
      attached,
      hasOk:
        body && typeof body === 'object'
          ? (body as { ok?: unknown }).ok
          : undefined,
    })
  }
  return accepted
}

export async function POST(req: Request) {
  const result = await handleContactRequest(req, {
    limit: limitContactRequest,
    deliveryConfigured: isContactDeliveryConfigured,
    verify: (token) => verifyTurnstileToken(token),
    deliver: deliverContact,
  })

  return NextResponse.json(result.body, {
    status: result.status,
    headers: result.headers,
  })
}
