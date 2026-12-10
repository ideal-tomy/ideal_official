import { buildConciergeResult } from '@/lib/concierge/build-result'
import { formatManYenRange } from '@/lib/concierge/estimate'
import type { FlowAnswer, IdealTrack } from '@/lib/concierge/ideal-flow'
import { getRootChoiceForTrack } from '@/lib/concierge/ideal-flow'

export function buildEstimateContactMessagePrefill(
  track: IdealTrack,
  answers: FlowAnswer[],
): string {
  const result = buildConciergeResult(track, answers)
  const root = getRootChoiceForTrack(track)
  return [
    '【質問に答えた概算見積もり（PDF添付）】',
    '',
    '詳細は添付の PDF をご確認ください。',
    root ? `ご相談の種別: ${root.label}` : '',
    `参考レンジ: ${formatManYenRange(result.estimate.minMan, result.estimate.maxMan)}`,
    '',
    'ご相談内容やご要望（任意）:',
    '',
  ]
    .filter(Boolean)
    .join('\n')
}