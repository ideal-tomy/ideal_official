/**
 * サイト案内 — 意図カタログ（テンプレ正本・課金ゼロ）
 */

import type { GuideIntentDef, GuideIntentId } from './types'

export const GUIDE_INTENTS: Record<Exclude<GuideIntentId, 'off_topic'>, GuideIntentDef> = {
  pricing: {
    id: 'pricing',
    chipLabel: '金額・見積もり',
    keywords: [
      '金額',
      '費用',
      '見積',
      '見積り',
      'いくら',
      '価格',
      'コスト',
      '相場',
      '料金',
      '予算',
      'estimate',
      'price',
      'cost',
    ],
    answer:
      '費用と導入効果はサービスページで試算できます。お問い合わせページでも、質問に答えて概算を作成できます。',
    primary: { label: '根拠：費用と導入効果の試算', href: '/#roi' },
    secondary: { label: '根拠：お問い合わせ・概算作成', href: '/contact' },
    showAsChip: true,
  },
  demos: {
    id: 'demos',
    chipLabel: '何ができるか',
    keywords: [
      '何ができる',
      'なにができる',
      'デモ',
      '触',
      '体験',
      'ギャラリー',
      'できること',
      '機能',
      'capability',
      'demo',
      '試し',
    ],
    answer:
      '建設の写真整理、介護の申し送り、シフト管理など、業務ごとのデモを体験できます。',
    primary: { label: '根拠：デモ一覧', href: '/demos' },
    showAsChip: true,
  },
  cases: {
    id: 'cases',
    chipLabel: '活用イメージ',
    keywords: [
      '実績',
      '事例',
      '活用',
      'イメージ',
      '業界',
      'ケース',
      '導入例',
      'case',
      '自社でも',
      '置き換',
    ],
    answer:
      'サービスページでは、Webサイト・LP、業務ツール、AIの開発ごとの進め方を紹介しています。',
    primary: { label: '根拠：開発ごとの進め方', href: '/#examples' },
    showAsChip: true,
  },
  contact: {
    id: 'contact',
    chipLabel: '連絡方法',
    keywords: [
      '連絡',
      '問い合わせ',
      'お問い合わせ',
      'メール',
      '電話',
      '相談したい',
      'コンタクト',
      'contact',
      '話を聞き',
    ],
    answer: 'ご相談はお問い合わせフォームから受け付けています。',
    primary: { label: '根拠：お問い合わせ', href: '/contact' },
    showAsChip: true,
  },
  how_we_work: {
    id: 'how_we_work',
    chipLabel: '進め方・依頼',
    keywords: [
      '導入',
      '進め方',
      '何が必要',
      'なにが必要',
      '依頼',
      '流れ',
      'どう進',
      'どうやっ',
      '手順',
      'プロセス',
      'はじめる',
      '始める',
      '大変',
      'how we work',
    ],
    answer:
      '相談から設計、開発、公開、運用・保守までの進め方をサービスページに掲載しています。',
    primary: { label: '根拠：相談から運用までの流れ', href: '/#steps' },
    showAsChip: true,
  },
  difference: {
    id: 'difference',
    chipLabel: 'idealの特徴',
    keywords: [
      '他社',
      '違い',
      'なぜideal',
      'なぜ ideal',
      '差別化',
      '強み',
      '特徴',
      'デモファースト',
      'reason',
      '普通の制作',
      'ほかと',
    ],
    answer:
      '課題の抽出と設計を同じチームで行い、開発と定着まで続けて担当します。',
    primary: { label: '根拠：サービス紹介', href: '/' },
    showAsChip: true,
  },
}

export const OFF_TOPIC_ANSWER =
  'その質問に答えられる情報は、サイト内では確認できません。'

export const GUIDE_CHIP_INTENTS = (
  Object.values(GUIDE_INTENTS) as GuideIntentDef[]
).filter((i) => i.showAsChip)

export function getGuideIntent(
  id: GuideIntentId,
): GuideIntentDef | undefined {
  if (id === 'off_topic') return undefined
  return GUIDE_INTENTS[id]
}
