/**
 * サイト案内 — テンプレ解決（クライアント／サーバー共用）
 */

import {
  getGuideIntent,
  OFF_TOPIC_ANSWER,
} from './intents'
import { isGuideIntentId } from './match'
import type { GuideIntentId, GuideLink, GuideReply, GuideRequest } from './types'

function linksFromIntent(intentId: Exclude<GuideIntentId, 'off_topic'>): GuideLink[] {
  const def = getGuideIntent(intentId)
  if (!def) return []
  const links: GuideLink[] = [def.primary]
  if (def.secondary) links.push(def.secondary)
  return links
}

export function buildTemplateReply(intentId: GuideIntentId): GuideReply {
  if (intentId === 'off_topic') {
    return {
      source: 'refuse',
      intent: 'off_topic',
      answer: OFF_TOPIC_ANSWER,
      links: [],
      showChips: false,
    }
  }

  const def = getGuideIntent(intentId)
  if (!def) {
    return buildTemplateReply('off_topic')
  }

  return {
    source: 'template',
    intent: intentId,
    answer: def.answer,
    links: linksFromIntent(intentId),
    showChips: false,
  }
}

/** チップに対応する公開ページの案内。自由入力はサーバー側の根拠一覧で解決する。 */
export function resolveGuideLocally(req: GuideRequest): GuideReply | null {
  if (req.intentId && isGuideIntentId(req.intentId)) {
    return buildTemplateReply(req.intentId)
  }

  return null
}
