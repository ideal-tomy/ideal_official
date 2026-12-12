import { buildContactEstimateFloorLines } from '@/lib/concierge/estimate'
import type { FlowAnswer, IdealTrack } from '@/lib/concierge/ideal-flow'
import { getRootChoiceForTrack } from '@/lib/concierge/ideal-flow'

export function buildEstimateContactMessagePrefill(
  track: IdealTrack,
  answers: FlowAnswer[],
): string {
  const root = getRootChoiceForTrack(track)
  const floors = buildContactEstimateFloorLines(track, answers)
  return [
    '【質問に答えた概算見積もり（PDF添付）】',
    '',
    '詳細は添付の PDF をご確認ください。',
    root ? `ご相談の種別: ${root.label}` : '',
    ...floors.map((line) => `${line.label}: ${line.amountLabel}`),
    '',
    'ご相談内容やご要望（任意）:',
    '',
  ]
    .filter(Boolean)
    .join('\n')
}