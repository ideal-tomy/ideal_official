import { contactReplyWindow } from '@/data/contact'
import { demosPageCards } from '@/data/demo-first/demos-page'
import { normalizeGuideMessage } from './match'
import { buildTemplateReply } from './resolve'
import type { GuideIntentId, GuideReply } from './types'

const demoAliases: Record<(typeof demosPageCards)[number]['id'], readonly string[]> = {
  'construction-record': ['建設デモ', '現場写真デモ', '写真整理デモ'],
  'customer-support': ['案内チャット', '案内チャットデモ', '業種別の案内チャット'],
  shift: ['シフト管理', 'シフト管理デモ', 'シフトデモ'],
  'quality-incident': ['品質インシデント', '品質インシデントデモ', '品質管理デモ'],
  'kaigo-handoff': ['介護デモ', '介護申し送りデモ', '介護の申し送り'],
  'logistics-dispatch': ['配車', '配車デモ', '帰り荷デモ'],
  'approval-inspection': ['受入検査', '受入検査デモ'],
  'childcare-records': ['保育支援', '保育支援デモ', '保育記録デモ', 'safechilddx'],
  'field-dandori': ['電気工事の段取り', '電気工事の段取りデモ', '現場ダンドリ'],
  'disaster-facilities': ['防災施設コンソール', '防災施設デモ', '防災デモ'],
}

// 文全体を照合する。範囲外の文に含まれる「費用」「デモ」などは根拠に使わない。
const siteTopics: readonly [RegExp, Exclude<GuideIntentId, 'off_topic'>][] = [
  [/^(?:(?:idealの|このサイトの)?(?:webサイト(?:制作)?|lp(?:制作)?|業務ツール(?:開発)?|webアプリ(?:開発)?|ai(?:開発|活用)?)(?:の|は|にかかる)?(?:費用|価格|料金|予算|見積もり|いくら)|(?:費用|料金|金額|見積もり|概算|費用の目安))(?:は|はいくら(?:ですか)?|ですか|を教えて(?:ください)?|を知りたい|の目安は)?$/, 'pricing'],
  [/^(?:デモ(?:一覧|を見る|を見たい|はどこ(?:ですか)?|はありますか)|(?:どんな|どのような)デモがありますか|何ができる(?:デモがありますか)?|触って試せるデモ)$/, 'demos'],
  [/^(?:活用イメージ|活用事例|開発例|(?:idealの)?活用(?:イメージ|事例)(?:は|はありますか|を見たい|を教えてください))$/, 'cases'],
  [/^(?:連絡方法|問い合わせ(?:方法|先|フォーム)|お問い合わせ(?:方法|先|フォーム)?|(?:どうやって|どこから)(?:問い合わせ|連絡)(?:できますか|すればいいですか))$/, 'contact'],
  [/^(?:(?:idealの)?(?:導入|開発|依頼|制作|製作|相談)の(?:流れ|進め方|手順)|進め方|(?:何から|どこから)(?:始めればいい|始めればよい|相談すればいい)ですか)(?:は|を教えて(?:ください)?)?$/, 'how_we_work'],
  [/^(?:idealの(?:特徴|開発方針|考え方)|idealはどんな(?:会社|チーム)ですか)(?:は|を教えて(?:ください)?)?$/, 'difference'],
]

const demoQuestion = /^(.+?)(?:では|で|は|の|について)(?:(?:どんなことが|何が|なにが)(?:できますか|できる|分かりますか|わかりますか)|何を(?:確認|体験|試すことが)(?:できますか|できる)|(?:概要|内容|見どころ|できること)(?:は|を教えて(?:ください)?)?|教えて(?:ください)?)$/

export function resolveSiteQuestion(message: string, pathname?: string): GuideReply {
  const text = normalizeGuideMessage(message)

  if (/^(?:(?:お問い合わせ|問い合わせ|連絡)(?:の|への|した後の|してからの)?)?(?:返信|返事|回答)(?:(?:は|まで)(?:通常)?(?:何営業日|何日|いつ|どれくらい|どのくらい)(?:ですか|です|かかりますか|かかる|か|頃ですか|に来ますか)?|の(?:目安|日数)(?:は|を教えて(?:ください)?)?)$/.test(text)) {
    return {
      ...buildTemplateReply('contact'),
      answer: contactReplyWindow,
      links: [{ label: '根拠：お問い合わせ', href: '/contact' }],
    }
  }

  if (/^(?:デモ(?:一覧)?(?:は|の掲載数は)?(?:何件|いくつ)(?:ですか|ありますか)?|掲載デモの件数)$/.test(text)) {
    return {
      ...buildTemplateReply('demos'),
      answer: `デモ一覧には、${demosPageCards.length}件のデモを掲載しています。`,
    }
  }

  const demoMatch = text.match(demoQuestion)
  const subject = demoMatch?.[1] ?? text
  const demo = demosPageCards.find((card) =>
    subject === 'このデモ' && demoMatch
      ? pathname === card.href
      : [card.title, ...demoAliases[card.id]].some((name) => normalizeGuideMessage(name) === subject),
  )
  if (demo) {
    return {
      ...buildTemplateReply('demos'),
      answer: demo.id === 'construction-record'
        ? '現場写真を整理し、報告書の下書きから管理側での確認までを試せます。'
        : demo.lead,
      links: [{ label: `根拠：${demo.title}`, href: demo.href }],
    }
  }

  const topic = siteTopics.find(([question]) => question.test(text))
  return buildTemplateReply(topic?.[1] ?? 'off_topic')
}
