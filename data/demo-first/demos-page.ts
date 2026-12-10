import type { FeaturedDemoCard } from '@/components/sections/demo-first/TopFeaturedDemoShowcase'
import { demoIntroHref } from '@/data/demo-first/top-featured-demos'
import { getDemoIntro, type DemoIntroId } from '@/data/demo-intro/demos'

function introCard<Id extends DemoIntroId>(id: Id, lead: string, tone: string, extraPreview?: string) {
  const demo = getDemoIntro(id)
  if (!demo) throw new Error(`Missing demo introduction: ${id}`)

  return {
    id,
    category: demo.category,
    cardTitle: demo.cardTitle,
    title: demo.plain,
    lead,
    tone,
    previews: extraPreview ? [demo.cardImage, extraPreview] : [demo.cardImage],
    href: demoIntroHref(id),
  }
}

export function demosPageCardHref(id: string) {
  return `/demos#demo-${id}`
}

export const demosPageCards = [
  {
    id: 'construction-record',
    category: '建設・現場',
    cardTitle: ['現場写真の整理から','報告書と確認業務まで'],
    title: '現場写真の整理から報告書と確認業務まで',
    lead: '写真を探す、書き写す、聞き直す。その負担を見直すヒントを、写真整理・下書き・管理側の確認までの体験で。',
    tone: 'linear-gradient(150deg,#5b2ea6 0%,#8b2088 48%,#d8156f 100%)',
    motionId: 'construction-record',
    href: '/demo/intro/construction-record',
  },
  {
    id: 'customer-support',
    category: '業種を選ばない',
    cardTitle: ['業種別の案内','チャットを試す'],
    title: '業種別の案内チャットを試す',
    lead: '定型の問い合わせに、根拠付きの案内を返す流れを体験できます。',
    tone: 'linear-gradient(150deg,#12306f 0%,#2b3fa0 50%,#5b34c4 100%)',
    previews: ['/images/demos/customer-support/01.jpg','/images/demos/customer-support/02.jpg'],
    href: '/demo/w/retail-support',
  },
  {
    id: 'shift',
    category: '飲食・食品',
    cardTitle: ['希望から','シフト案をつくる'],
    title: '希望からシフト案をつくる',
    lead: '希望提出から割当案、確定通知、急な欠勤への対応までを、スタッフと店長の画面で体験できます。',
    tone: 'linear-gradient(150deg,#8c1355 0%,#c31f5c 50%,#e05a34 100%)',
    previews: ['/images/demos/shift/01.jpg','/images/demos/shift/02.jpg'],
    href: demoIntroHref('shift'),
  },
  {
    id: 'quality-incident',
    category: '製造・設備',
    cardTitle: ['品質インシデントを','画面で追う'],
    title: '品質インシデントを画面で追う',
    lead: '発見→原因候補→是正・承認まで、架空データで画面構成を確認できます。',
    tone: 'linear-gradient(150deg,#2a1b5e 0%,#4b2a94 55%,#7b2fb0 100%)',
    motionId: 'quality-incident',
    href: '/demo/intro/quality-incident',
  },
  {
    id: 'kaigo-handoff',
    category: '医療・介護・保育・薬局',
    cardTitle: ['申し送り・面談・','日報をまとめる'],
    title: '申し送り・面談・日報をまとめる',
    lead: '時刻ごとのメモをまとめ、確認して記録する体験です。面談・日報・一覧もあります。',
    tone: 'linear-gradient(150deg,#8c1355 0%,#c31f5c 50%,#e05a34 100%)',
    motionId: 'kaigo-handoff',
    href: '/demo/intro/kaigo-handoff',
  },
  introCard(
    'logistics-dispatch',
    '配車盤で空車になる便を見つけ、積地や時間を見ながら帰り荷の候補を確認できます。',
    'linear-gradient(150deg,#173550 0%,#265887 55%,#356caa 100%)',
    '/images/demos/logistics-dispatch/02.jpg',
  ),
  introCard(
    'approval-inspection',
    '図面と材料証明書を照合し、要確認の項目と承認の根拠を追えます。',
    'linear-gradient(150deg,#28215e 0%,#403883 55%,#6456ab 100%)',
    '/images/demos/approval-inspection/02.jpg',
  ),
  {
    id: 'childcare-records',
    category: '医療・介護・保育・薬局',
    cardTitle: ['園の出来事を', '報告書の下書きに'],
    title: '園の出来事を報告書の下書きに',
    lead: '園の決まりに沿った報告書と、保護者への連絡文の下書きを確認できます。',
    tone: 'linear-gradient(150deg,#79405b 0%,#9f416d 50%,#ae4c4d 100%)',
    previews: ['/images/demos/childcare-records/01.jpg'],
    href: '/demo/w/childcare-records',
  },
  introCard(
    'field-dandori',
    'サンプル現場を選び、工事に必要な申請・人員・書類の段取り案を確認できます。',
    'linear-gradient(150deg,#573725 0%,#774524 50%,#9a6030 100%)',
    '/images/demos/field-dandori/01.jpg',
  ),
  introCard(
    'disaster-facilities',
    '平常時の点検記録と災害時の開設判定を切り替え、避難所の開設条件と根拠を確認できます。',
    'linear-gradient(150deg,#173c4b 0%,#245b64 55%,#34716f 100%)',
    '/images/demos/disaster-facilities/02.jpg',
  ),
] satisfies readonly (FeaturedDemoCard & { title: string })[]
