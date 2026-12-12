import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  formatManYenRange,
  formatPricingLineRange,
} from '../concierge/estimate.ts'
import { PRICING_LINES } from '../concierge/pricing-rules.ts'

describe('概算金額の下限表示', () => {
  it('合計は上限を含まず「◯万円〜」で終わる', () => {
    assert.equal(formatManYenRange(30, 80), '30万円〜')
    assert.equal(formatManYenRange(50, 150), '50万円〜')
  })

  it('内訳のベース項目と追加項目は上限を含まず「万円〜」で終わる', () => {
    assert.equal(formatPricingLineRange(PRICING_LINES.corporate), '30万円〜')
    assert.equal(formatPricingLineRange(PRICING_LINES.admin), '＋20万円〜')
  })
})
