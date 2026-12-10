import type { IdealTrack } from '@/lib/concierge/ideal-flow'

/** docs/code_artifact.html の補足文（ルート選択） */
export const ROOT_CHOICE_DESC: Record<IdealTrack, string> = {
  web: 'コーポレートサイト・採用・LP・集客・ブランディング刷新',
  app: '社内業務システム・SaaS・顧客管理・DX・自動化',
  ai: '生成AI活用・業務自動化・データ分析・AIアシスタント',
  unsure: '課題の整理・壁打ち・企画・技術的な実現性の検証',
  bc: 'Web3・ブロックチェーン・空間コンピューティング・先端技術検証',
}

/** 選択肢ごとの短い補足（あれば表示） */
export const FLOW_CHOICE_DESC: Partial<Record<string, string>> = {
  'web-new': 'ゼロからの構成・デザイン・実装を想定',
  'web-refresh': '現行サイトの情報設計や導線の見直しを含む',
  'web-ops': '画面だけでなく業務フロー改善まで視野に入れる',
  'app-new': '新規の業務アプリ・社内ツールを一から構築',
  'app-grow': '既存ツールへの機能追加やUX改善',
  'app-poc': '小さく動く試作から検証を始める',
  'tl-asap': '着手時期が近い前提で体制を想定',
  'tl-1-3': '短期的な立ち上げ・要件固めを想定',
  'tl-half': '余裕をもった検討・準備期間を想定',
  'tl-research': '情報収集・社内調整が中心のフェーズ',
}