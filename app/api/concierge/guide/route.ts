import { NextResponse } from 'next/server'
import { resolveGuideLocally } from '@/lib/concierge/guide/resolve'
import { guideRequestSchema } from '@/lib/concierge/guide/schema'
import { resolveSiteQuestion } from '@/lib/concierge/guide/site-answers'

export const runtime = 'nodejs'

export async function POST(req: Request) {
  const body: unknown = await req.json().catch(() => null)
  const parsed = guideRequestSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: '質問を入力してください。' }, { status: 400 })
  }

  // 自由入力は登録済みのサイト情報に照合し、外部サービスに送信しない。
  const { message, intentId, pageContext } = parsed.data
  const reply = message?.trim()
    ? resolveSiteQuestion(message, pageContext?.pathname)
    : resolveGuideLocally({ intentId })
  return NextResponse.json(reply)
}
