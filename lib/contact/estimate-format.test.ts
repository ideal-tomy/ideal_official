import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  buildContactEstimateFloorLines,
  formatManYenRange,
  formatPricingLineRange,
} from '../concierge/estimate.ts'
import { PRICING_LINES } from '../concierge/pricing-rules.ts'
import type { FlowAnswer } from '../concierge/ideal-flow.ts'

const timeline: FlowAnswer = {
  stepId: 'timeline',
  choiceId: 'tl-1-3',
  label: '1〜3か月以内',
}

describe('概算金額の下限表示', () => {
  it('合計は上限を含まず「◯万円〜」で終わる', () => {
    assert.equal(formatManYenRange(80, 150), '80万円〜')
    assert.equal(formatManYenRange(150, 300), '150万円〜')
  })

  it('内訳のベース項目と追加項目は上限を含まず「万円〜」で終わる', () => {
    assert.equal(formatPricingLineRange(PRICING_LINES.corporate), '80万円〜')
    assert.equal(formatPricingLineRange(PRICING_LINES.admin), '＋20万円〜')
  })

  it('Web はサイト制作と相談の二行で、追加項目を足さない', () => {
    const lines = buildContactEstimateFloorLines('web', [
      {
        stepId: 'situation',
        choiceId: 'web-ops',
        label: '業務プロセスの改善・効率化をしたい',
      },
      timeline,
    ])
    assert.deepEqual(
      lines.map((l) => `${l.label}:${l.amountLabel}:${l.primary}`),
      [
        'サイト制作の目安:80万円〜:true',
        '相談の整理:10万円〜:false',
      ],
    )
  })

  it('アプリと AI はそれぞれの開発下限と相談の二行', () => {
    assert.deepEqual(
      buildContactEstimateFloorLines('app', [
        {
          stepId: 'situation',
          choiceId: 'app-new',
          label: '新規で業務ツールやWebアプリをつくりたい',
        },
        timeline,
      ]).map((l) => `${l.label}:${l.amountLabel}`),
      ['アプリ・業務ツールの目安:150万円〜', '相談の整理:10万円〜'],
    )
    assert.deepEqual(
      buildContactEstimateFloorLines('ai', [
        {
          stepId: 'situation',
          choiceId: 'ai-workflow',
          label: '業務フローへの組み込み・効率化',
        },
        timeline,
      ]).map((l) => `${l.label}:${l.amountLabel}`),
      ['AIプロトタイプの目安:100万円〜', '相談の整理:10万円〜'],
    )
  })

  it('未定は相談を主表示にし、近い領域の開発下限を添える', () => {
    const lines = buildContactEstimateFloorLines('unsure', [
      {
        stepId: 'situation',
        choiceId: 'us-idea',
        label: '課題やアイデアはあるが形になっていない',
      },
      timeline,
      {
        stepId: 'closest-area',
        choiceId: 'near-ai',
        label: 'AIプロトタイプ・自動化',
      },
    ])
    assert.deepEqual(
      lines.map((l) => `${l.label}:${l.amountLabel}:${l.primary}`),
      [
        '相談の整理:10万円〜:true',
        'AIプロトタイプの目安:100万円〜:false',
      ],
    )
  })

  it('LAB は相談無料と設計の二行', () => {
    const lines = buildContactEstimateFloorLines('bc', [
      {
        stepId: 'situation',
        choiceId: 'bc-dao',
        label: 'DAO・ガバナンスまわりの整理',
      },
      timeline,
    ])
    assert.deepEqual(
      lines.map((l) => `${l.label}:${l.amountLabel}:${l.primary}`),
      ['LABの相談:無料:false', 'LAB設計の目安:80万円〜:true'],
    )
  })
})
