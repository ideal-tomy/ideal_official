import type { GuideReply, GuideRequest } from '@/lib/concierge/guide/types'

export async function postGuideChat(body: GuideRequest): Promise<GuideReply> {
  const res = await fetch('/api/concierge/guide', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    throw new Error('Site guide is unavailable')
  }

  return (await res.json()) as GuideReply
}
