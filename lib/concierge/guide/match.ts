/**
 * サイト案内 — ルールベース意図マッチ（LLM 不使用）
 */

import type { GuideIntentId } from './types'
import { GUIDE_INTENT_IDS } from './types'

export function normalizeGuideMessage(raw: string): string {
  return raw
    .trim()
    .normalize('NFKC')
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[?!。]+$/, '')
}

export function isGuideIntentId(value: string): value is GuideIntentId {
  return (GUIDE_INTENT_IDS as readonly string[]).includes(value)
}
