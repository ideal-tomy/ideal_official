import type { Metadata } from 'next'
import { InstrumentEmbed } from '@/components/research/InstrumentEmbed'

export const metadata: Metadata = {
  title: '正直さの物理法則 — Proof of Contribution Instrument | ideal',
  description:
    '貢献をAIが観測し、ブロックチェーンに記録する。整合性を測る ξ 計器を動かせる、Proof of Contribution の技術提案デモ。',
  openGraph: {
    url: './',
    title: '正直さの物理法則 — Proof of Contribution Instrument | ideal',
    description:
      '思想を技術で補うインタラクティブな概念計器。観測→記録→測定→執行→フィードバックのループを体感できます。',
    type: 'website',
    locale: 'ja_JP',
  },
}

export default function PocInstrumentPage() {
  return <InstrumentEmbed />
}
