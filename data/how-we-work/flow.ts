import type { PricingLineId } from '@/lib/concierge/pricing-rules'

export type HowWeWorkFlowStep = {
  id: string
  name: string
  nameParts?: readonly string[]
  body: string
  boundary: string
}

/** 導入の流れ。依頼する側が、何をどう頼み、どこで契約するかを書く */
export const howWeWorkFlow = {
  eyebrow: '導入の流れ',
  heading: ['悩みの内容に合わせて', '依頼内容を決められます'],
  body: ['案内ページひとつから、中堅企業の業務システムまで、同じ窓口で受けています。'],
  asks: {
    heading: ['よくある３つの悩み。'],
    items: [
      {
        id: 'undecided',
        title: '何を作ればいいかわからない',
        titleLines: ['何を作ればいいか', 'わからない'],
        body: '困っている場面を伝えてください。今の作業内容や悩みを聞き、解決するための方法や、作るものと範囲を提案します。',
      },
      {
        id: 'decided',
        title: 'どこに頼めばいいかわからない',
        titleLines: ['どこに頼めばいいか', 'わからない'],
        body: 'ページ、業務の画面、AIの試作など、頼みたいものを伝えてください。範囲と金額の目安を確認し、頼むかを決められます。',
      },
      {
        id: 'review',
        title: '開発会社とのやり取りに自信がない',
        titleLines: ['開発会社とのやり取りに', '自信がない'],
        body: '受け取った見積や提案書などを一緒に確認。開発会社の選定から、開発内容の合理性、費用の妥当性なども一緒に検討します',
      },
    ],
  },
  map: {
    title: '契約までの流れ',
  },
  details: {
    title: 'ステップごとの詳細',
    open: 'ステップ詳細',
    close: '詳細を閉じる',
  },
  steps: [
    {
      id: 'ask-consult',
      name: 'まずはご相談',
      body: '普段の仕事で、手間がかかっていることをお聞きします。いつも使っている書類や画面があれば、見せてください。',
      boundary: '何を作るか決まっていなくても、ご相談いただけます。',
    },
    {
      id: 'ask-scope',
      name: '費用と期間の目安',
      body: 'お話をもとに、どんなものを作るか、費用と期間の目安をお伝えします。',
      boundary: 'この時点では、依頼するかどうかを決める必要はありません。',
    },
    {
      id: 'ask-trial',
      name: '必要に応じてお試し',
      nameParts: ['必要に応じて', 'お試し'],
      body: '使い勝手が気になる場合は、一部を作ってお試しいただけます。実際に使う方にも触っていただけます。',
      boundary: 'お試しにかかる費用は、始める前にお伝えします。',
    },
    {
      id: 'ask-contract',
      name: '見積もりとご契約',
      body: '作る内容と費用をまとめた見積書をお渡しします。ご納得いただけたら、契約して開発を始めます。',
      boundary: '途中で追加したいことがあれば、内容と費用をその都度ご相談します。',
    },
    {
      id: 'ask-next',
      name: '使い始めてから',
      body: '使い方で分からないことや、使ってみて直したいところがあれば、ご相談ください。',
      boundary: '公開後にどこまでお手伝いするかは、別途ご相談します。',
    },
  ] satisfies readonly HowWeWorkFlowStep[],
  scales: {
    heading: ['規模に合わせて、', '契約の分け方を変えます。'],
    head: { how: '進め方', example: '実例' },
    rows: [
      {
        size: '小規模',
        example: '案内ページ、会社案内、小さなツール',
        how: '相談で範囲が合えば、正式な見積を受け取って契約します。',
      },
      {
        size: '中規模',
        example: '業務で使う画面、AIの試作',
        how: '絞った範囲を試してから、本番を契約します。',
      },
      {
        size: '大きめ',
        example: '中堅企業の業務全体、部署をまたぐ仕組み',
        how: '最初の範囲だけを契約し、続きは使いながら別の依頼にします。',
      },
    ],
  },
  prices: {
    heading: ['金額は、はじめる目安です。'],
    promise: ['正式な見積もりは、お問い合わせください。'],
    basesLabel: 'はじめる業務の目安',
    addonsLabel: '足すと広がる目安',
    bases: [
      { id: 'discovery', period: '1週間〜', points: ['課題の整理', '作る範囲の切り分け'] },
      { id: 'lp', period: '1週間〜', points: ['案内のページ', '問い合わせまでの構成'] },
      { id: 'corporate', period: '2週間〜', points: ['会社案内', '複数ページの公開'] },
      { id: 'small_web_app', period: '1ヶ月〜', points: ['業務で使う画面', '小さなツール'] },
      { id: 'ai_prototype', period: '2週間〜', points: ['試すための試作', '精度を見る範囲'] },
    ] satisfies readonly { id: PricingLineId; period: string; points: readonly string[] }[],
    addons: [
      { id: 'ocr', points: ['文書や画像の読み取り'] },
      { id: 'external_api', points: ['別のサービスとの接続'] },
      { id: 'admin', points: ['中の人向けの画面'] },
      { id: 'db_integration', points: ['記録を残す基盤'] },
    ] satisfies readonly { id: PricingLineId; points: readonly string[] }[],
    contactLink: { label: '正式な見積もりを問い合わせる →', href: '/contact' },
  },
  outro: {
    servicesLink: { label: '作る側の手順は、サービス内容へ →', href: '/services#steps' },
  },
} as const

export const howWeWorkTopBand = {
  text: '契約までの判断は、導入の流れにまとめています。',
  link: { label: '導入の流れを見る →', href: '/how-we-work' },
} as const
