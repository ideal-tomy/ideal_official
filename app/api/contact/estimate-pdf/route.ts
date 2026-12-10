import { NextResponse } from 'next/server'
import { z } from 'zod'
import {
  buildEstimatePdfBytes,
  estimatePdfFilename,
} from '@/lib/contact/estimate-pdf-server'
import type { IdealTrack } from '@/lib/concierge/ideal-flow'
import { ROOT_CHOICES, STEPS_BY_TRACK } from '@/lib/concierge/ideal-flow'

const trackSchema = z.enum(['web', 'app', 'ai', 'bc', 'unsure'])

const answerSchema = z.object({
  stepId: z.string().max(40),
  choiceId: z.string().max(40),
  label: z.string().max(200),
})

const bodySchema = z.object({
  track: trackSchema,
  answers: z.array(answerSchema).max(8),
})

function answersMatchTrack(
  track: IdealTrack,
  answers: z.infer<typeof answerSchema>[],
): boolean {
  const steps = STEPS_BY_TRACK[track]
  if (answers.length !== steps.length) return false
  for (let i = 0; i < steps.length; i += 1) {
    const step = steps[i]
    const answer = answers[i]
    if (!step || !answer || answer.stepId !== step.id) return false
    const valid = step.choices.some((c) => c.id === answer.choiceId)
    if (!valid) return false
  }
  return true
}

export async function POST(req: Request) {
  let raw: unknown
  try {
    raw = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_body' }, { status: 400 })
  }

  const parsed = bodySchema.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'invalid_input' }, { status: 400 })
  }

  const { track, answers } = parsed.data
  const rootValid = ROOT_CHOICES.some((c) => c.track === track)
  if (!rootValid || !answersMatchTrack(track, answers)) {
    return NextResponse.json({ ok: false, error: 'invalid_flow' }, { status: 400 })
  }

  try {
    const bytes = await buildEstimatePdfBytes(track, answers)
    const base64 = Buffer.from(bytes).toString('base64')
    return NextResponse.json({
      ok: true,
      filename: estimatePdfFilename(),
      contentBase64: base64,
    })
  } catch (err) {
    console.error('[estimate-pdf]', err)
    return NextResponse.json({ ok: false, error: 'pdf_failed' }, { status: 500 })
  }
}