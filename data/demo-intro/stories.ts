import type { DemoIntroId } from '@/data/demo-intro/demos'

/**
 * /demo/intro/[id] の原稿。
 */

export type DemoIntroImage = {
  src: string
  width: number
  height: number
}

export type DemoIntroStep = {
  headline: string
  subtitle: string
  image: DemoIntroImage
  alt: string
}

export type DemoIntroPreviewCard = {
  label: string
  headline: string[]
  caption: string
  image: DemoIntroImage
  alt: string
  objectPosition?: string
}

export type DemoIntroCapabilityStep = {
  step: string
  featureTag: string
  roleTag: string
  title: string
  body: string
  image: DemoIntroImage
  alt: string
  objectPosition?: string
}

export type DemoIntroGuideStep = {
  title: string
  body: string
}

export type DemoIntroDetailPoint = {
  heading: string
  body: string
  look: string
}

export type DemoIntroDetailItem = {
  title: string
  points: DemoIntroDetailPoint[]
  flow: string
  note?: string
  linkPath?: string
  linkLabel?: string
}

export type DemoIntroAppStoreView = {
  previews: DemoIntroPreviewCard[]
  capabilitySteps?: DemoIntroCapabilityStep[]
  ctaSubtext?: string
  tipTitle?: string
  tipLead?: string
  tipNote?: string
  guideToggleLabel?: string
  guideHeading?: string
  guideSteps?: DemoIntroGuideStep[]
  changeEyebrow: string
  changeTitle: string[]
  backgroundTitle: string
  backgroundAudience: string
  /** チップ表示用。未指定時は audience を1行表示 */
  backgroundAudienceChips?: string[]
  /** 業務セクション右側の広い画面。未指定なら画像は出さない */
  audienceImage?: DemoIntroImage & { alt: string }
  backgroundProblems: string[]
  backgroundApproach: string
  backgroundApproachLabel?: string
  changeNote: string
  detailsEyebrow: string
  detailsTitle: string
  detailsLead: string
  details: DemoIntroDetailItem[]
  closingEyebrow: string
  closingTitleLines: string[]
  closingBodyLines: string[]
  closingDetailTitle: string
  closingDetailBody: string
  closingDetailLinkLabel: string
  closingReflectionItems?: { title: string; body: string }[]
}

export type DemoIntroStory = {
  eyebrow: string
  title: string[]
  intro: string[]
  cta: string
  heroImage: DemoIntroImage
  previewTitle: string
  meta: [string, string][]
  steps: DemoIntroStep[]
  changes: [string, string][]
  conditionSummary: string[]
  conditionTitle: string
  conditions: string[]
  closingTitle: string
  closing: string
  related: DemoIntroId[]
  appStoreView?: DemoIntroAppStoreView
}

const phone = (src: string): DemoIntroImage => ({ src, width: 780, height: 1688 })

const consoleImage = (src: string): DemoIntroImage => ({ src, width: 1280, height: 800 })

export const DEMO_INTRO_STORIES: Record<DemoIntroId, DemoIntroStory> = {
  shift: {
    eyebrow: '飲食店のシフト管理',
    title: ['希望を集めて、シフト案をつくる。'],
    intro: ['スタッフの希望を受け取り、店長画面で割当案を確認。', '確定後に欠勤が出た場合の対応も試せます。'],
    cta: 'シフト管理デモを開く',
    heroImage: consoleImage('/images/demos/shift/detail-overview.jpg'),
    previewTitle: '希望提出からシフトの確定まで',
    meta: [
      ['使う人', '店舗スタッフ・店長'],
      ['体験の流れ', '2ステップ'],
      ['人が確認する点', '割当の調整と確定'],
    ],
    steps: [
      {
        headline: 'スタッフが希望を出す',
        subtitle: 'スタッフ画面で勤務を希望する枠と提出状況を確認します。',
        image: phone('/images/demos/shift/01.jpg'),
        alt: '勤務希望を入力するスタッフ画面',
      },
      {
        headline: '店長が割当案を確認する',
        subtitle: '同じ店舗の店長画面に切り替え、希望と条件に沿う割当案を確認して確定します。',
        image: phone('/images/demos/shift/02.jpg'),
        alt: '店長がシフト案を確認する画面',
      },
    ],
    changes: [
      ['スタッフごとに希望を聞いて転記する', '提出状況と希望を画面で確認する'],
      ['割当を一枠ずつ組む', '割当案から調整が必要な枠を見つける'],
      ['欠勤の連絡を受けて代わりを探す', '欠勤時の候補と連絡の流れを確認する'],
    ],
    conditionSummary: ['架空店舗「みなと屋」のシナリオで試せます。', '通知や代替スタッフへの打診はデモ内の演出です。'],
    conditionTitle: 'サンプルの進め方',
    conditions: ['初期画面では主人公の希望が提出済みです。店長タブで横浜西口店を選ぶと、同じ店舗で続きを確認できます。'],
    closingTitle: '店長画面でシフト案を確認する',
    closing: 'スタッフと店長を切り替えて、それぞれの画面で何を確認するか試せます。',
    related: ['logistics-dispatch'],
    appStoreView: {
      previews: [
        {
          label: 'スタッフが希望を出す',
          headline: ['スタッフ画面で、', '勤務希望を出す。'],
          caption: 'スタッフ画面で勤務を希望する枠と提出状況を確認します。',
          image: phone('/images/demos/shift/detail-01.jpg'),
          alt: '勤務希望を入力するスタッフ画面',
        },
        {
          label: '店長が割当案を確認する',
          headline: ['店長画面で、', '割当案を確認して確定する。'],
          caption: '同じ店舗の店長画面に切り替え、希望と条件に沿う割当案を確認して確定します。',
          image: phone('/images/demos/shift/detail-02.jpg'),
          alt: '店長がシフト案を確認する画面',
        },
        {
          label: '確定通知を確認する',
          headline: ['確定後の通知を確認する。'],
          caption: '確定後の通知を確認する。',
          image: phone('/images/demos/shift/detail-03.jpg'),
          alt: 'シフト確定後の通知を表示した店長画面',
        },
      ],
      ctaSubtext: '登録不要・架空店舗「みなと屋」のシナリオで体験',
      tipTitle: '体験のポイント',
      tipLead: '希望を聞き回って表へ転記する作業を、割当案の確認と調整に置き換える流れを試せます。',
      tipNote: '※削減できる時間は業務や使い方によって異なります。まずはサンプルでお試しください。',
      guideToggleLabel: '詳しい操作手順を見る',
      guideHeading: 'デモの操作手順（所要時間：約2分）',
      guideSteps: [
        {
          title: 'スタッフが希望を出す',
          body: 'スタッフ画面で勤務希望の枠と提出状況を確認し、提出の流れを見ます。',
        },
        {
          title: '店長が割当案を確認する',
          body: '店長タブで横浜西口店を選び、割当案の確認や欠勤時の対応を試せます（通知や打診はデモ内の演出で実送信しません）。',
        },
      ],
      changeEyebrow: 'このデモでできること',
      changeTitle: ['希望の回収から割当案の確認・確定まで、', '実際の流れをサンプルで体験。'],
      backgroundTitle: 'こんな業務で使えます',
      backgroundAudience: '店長・シフト担当者・店舗スタッフの方へ',
      backgroundAudienceChips: ['店長', 'シフト担当', 'エリア管理', '店舗スタッフ'],
      audienceImage: { ...consoleImage('/images/demos/shift/detail-overview.jpg'), alt: '店長が割当案と必要人数を確認する画面' },
      backgroundProblems: [
        'スタッフごとの希望をLINEや紙で集め、シフト表へ転記する作業に時間がかかる。',
        '人数や時間帯の条件を見ながら一枠ずつ組む負担が店長に集中している。',
        '確定後に急な欠勤が出たとき、代わりの候補探しと連絡が慌ただしくなる。',
      ],
      backgroundApproach: 'スタッフ画面と店長画面を切り替えて、希望提出から割当確定まで試せます。',
      changeNote: '通知や代替スタッフへの打診はデモ内の演出で、実際の送信は行いません。',
      detailsEyebrow: '詳しい操作方法',
      detailsTitle: 'デモの操作手順',
      detailsLead: 'スタッフ画面と店長画面を切り替えて確認できます。',
      details: [],
      closingEyebrow: '自社で使う場合を考える',
      closingTitleLines: ['架空店舗のシナリオで、', '希望提出から確定まで。'],
      closingBodyLines: ['店舗のシフト作成と比べながら操作してみてください。'],
      closingDetailTitle: '自社で使うときに考えたいこと',
      closingDetailBody: '希望回収や欠勤時の対応を思い浮かべてみてください。',
      closingDetailLinkLabel: 'シフト管理デモを開く',
      closingReflectionItems: [
        {
          title: '集めるのに手間がかかる希望',
          body: '提出が遅れやすいスタッフや、聞き直しが多くなる時間帯の希望を思い浮かべてください。',
        },
        {
          title: '店長が調整したい配置条件',
          body: '繁忙帯の人数や新人・ベテランの組み合わせなど、人の目で微調整したい条件を思い浮かべてください。',
        },
        {
          title: '欠勤時に確認したい候補',
          body: '急な休みが出たときに、誰へ声をかけるか判断するための情報を思い浮かべてください。',
        },
      ],
    },
  },
  'field-dandori': {
    eyebrow: '電気工事の現場準備',
    title: ['電気工事に必要な段取りを確認する。'],
    intro: ['サンプル現場を選び、工事内容と作業日から必要な準備を確認。', '申請、人員、書類を作業日から逆算して見渡せます。'],
    cta: '現場ダンドリを開く',
    heroImage: consoleImage('/images/demos/field-dandori/detail-overview.jpg'),
    previewTitle: '現場の入力から申請・手配の確認まで',
    meta: [
      ['使う人', '電気工事の現場責任者・事務'],
      ['体験の流れ', '2ステップ'],
      ['人が確認する点', '所轄窓口・期限・手配内容'],
    ],
    steps: [
      {
        headline: 'サンプル現場を選ぶ',
        subtitle: '道玄坂の建柱工事などを選ぶと、住所や工事種別が入力されます。',
        image: consoleImage('/images/demos/field-dandori/01.jpg'),
        alt: 'サンプル現場と作業条件の入力画面',
      },
      {
        headline: '段取り案を確認する',
        subtitle: '必要な申請、職種別の人員、書類と作業日までの日程を確認します。',
        image: consoleImage('/images/demos/field-dandori/02.jpg'),
        alt: '申請、人員、書類を並べた段取り案',
      },
    ],
    changes: [
      ['窓口と必要書類を別々に調べる', '現場条件に応じた準備の候補をまとめて確認する'],
      ['作業日を決めてから個別に手配する', '作業日から逆算した日程を見て手配する'],
    ],
    conditionSummary: ['窓口、期限、人員数はサンプル値です。', '実際の工事では所轄窓口と現場条件を確認してください。'],
    conditionTitle: 'サンプル値の扱い',
    conditions: ['許可窓口や提出期限は道路の種別や所轄の運用で異なります。申請書の表示は下書きです。'],
    closingTitle: 'サンプル現場で段取りを見る',
    closing: '現場を選び、「段取りを生成する」を押すと準備項目を確認できます。',
    related: ['construction-record', 'approval-inspection'],
    appStoreView: {
      previews: [
        {
          label: 'サンプル現場を選ぶ',
          headline: ['サンプル現場を選んで、', '作業条件を入力する。'],
          caption: '道玄坂の建柱工事などを選ぶと、住所や工事種別が入力されます。',
          image: phone('/images/demos/field-dandori/detail-01.jpg'),
          alt: 'サンプル現場と作業条件の入力画面',
        },
        {
          label: '段取り案を確認する',
          headline: ['申請・人員・書類を、', '作業日から逆算して見る。'],
          caption: '必要な申請、職種別の人員、書類と作業日までの日程を確認します。',
          image: phone('/images/demos/field-dandori/detail-02.jpg'),
          alt: '申請、人員、書類を並べた段取り案',
        },
        {
          label: '申請書の下書きを開く',
          headline: ['申請に必要な記載項目を確認する。'],
          caption: '申請に必要な記載項目を確認する。',
          image: phone('/images/demos/field-dandori/detail-03.jpg'),
          alt: '道路使用許可申請書の下書き',
        },
      ],
      ctaSubtext: '登録不要・サンプル現場の条件で今すぐ体験',
      tipTitle: '体験のポイント',
      tipLead: '窓口や必要書類を個別に調べ直す作業を、逆算スケジュールと手配候補の確認に置き換える流れを試せます。',
      tipNote: '※削減できる時間は業務や使い方によって異なります。まずはサンプルでお試しください。',
      guideToggleLabel: '詳しい操作手順を見る',
      guideHeading: 'デモの操作手順（所要時間：約2分）',
      guideSteps: [
        {
          title: 'サンプル現場を選ぶ',
          body: '道玄坂の建柱工事などのサンプル現場を選び、住所・工事種別・作業日が入力された状態を確認します。',
        },
        {
          title: '段取り案を確認する',
          body: '「段取りを生成する」を押し、必要な申請・職種別人員・書類と逆算日程を確認します（申請書は下書き表示で実送信しません）。',
        },
      ],
      changeEyebrow: 'このデモでできること',
      changeTitle: ['現場条件の入力から申請・手配の逆算まで、', '実際の流れをサンプルで体験。'],
      backgroundTitle: 'こんな業務で使えます',
      backgroundAudience: '電気工事の現場責任者・施工管理・事務担当者の方へ',
      backgroundAudienceChips: ['現場責任者', '施工管理', '工事事務', '電気工事'],
      audienceImage: { ...consoleImage('/images/demos/field-dandori/detail-overview.jpg'), alt: 'サンプル現場の申請・人員・書類を確認する画面' },
      backgroundProblems: [
        '工事のたびに所轄窓口や必要書類を調べ直す手間がかかっている。',
        '申請の提出期限や人員手配のタイミングが担当者の頭の中に属人化している。',
        '作業日から逆算した準備全体を見渡せず、手配漏れが起きやすい。',
      ],
      backgroundApproach: '現場条件から必要な申請・人員・書類と逆算日程をまとめて確認できます。',
      changeNote: '窓口や期限はサンプル値です。実際の工事では所轄窓口を確認してください。',
      detailsEyebrow: '詳しい操作方法',
      detailsTitle: 'デモの操作手順',
      detailsLead: 'サンプル現場の選択から段取り案の確認まで試せます。',
      details: [],
      closingEyebrow: '自社で使う場合を考える',
      closingTitleLines: ['サンプル現場で、', '段取りの逆算まで。'],
      closingBodyLines: ['普段の工事準備と比べながら操作してみてください。'],
      closingDetailTitle: '自社で使うときに考えたいこと',
      closingDetailBody: '申請期限や手配の抜け漏れを防ぐ観点を思い浮かべてみてください。',
      closingDetailLinkLabel: '現場ダンドリを開く',
      closingReflectionItems: [
        {
          title: '調べ直しが多い申請や窓口',
          body: '道路使用許可や占用申請など、現場ごとに条件を確認している手続きを思い浮かべてください。',
        },
        {
          title: '手配が遅れやすい人員・資機材',
          body: '誘導員や高所作業車など、早めに押さえておきたい手配項目を思い浮かべてください。',
        },
        {
          title: '着工前に必ず確認したい書類',
          body: '安全書類や施工計画など、作業日前に抜け漏れなく揃えたい書類を思い浮かべてください。',
        },
      ],
    },
  },
  'disaster-facilities': {
    eyebrow: '自治体の防災施設管理',
    title: ['日頃の点検記録から、避難所の開設条件を確認する。'],
    intro: ['平常時の点検期限と災害時の開設判定を切り替えて確認。', '現場画像と関連する点検記録を見ながら、判断の根拠を追えます。'],
    cta: '防災施設コンソールを開く',
    heroImage: consoleImage('/images/demos/disaster-facilities/detail-overview.jpg'),
    previewTitle: '点検記録から開設判断の根拠まで',
    meta: [
      ['使う人', '自治体の防災・施設担当'],
      ['体験の流れ', '2ステップ'],
      ['人が確認する点', '開設条件と現場画像の根拠'],
    ],
    steps: [
      {
        headline: '施設一覧で点検・開設状況を見る',
        subtitle: '総合体育館や公民館を選び、平常時の点検期限と災害時の開設判定・収容定員を確認します。',
        image: consoleImage('/images/demos/disaster-facilities/01.jpg'),
        alt: '防災施設の一覧と開設判定',
      },
      {
        headline: '開設条件の根拠を確認する',
        subtitle: 'インシデント画面で搬入口の車両、非常口の備品、発電機の点検記録を照合します。',
        image: consoleImage('/images/demos/disaster-facilities/02.jpg'),
        alt: '開設条件と関連する点検記録を表示したインシデント画面',
      },
    ],
    changes: [
      ['施設ごとに点検簿や写真を探す', '施設一覧から関係する画像と記録を開く'],
      ['判定結果だけを共有する', '開設条件とその根拠を合わせて確認する'],
    ],
    conditionSummary: ['架空自治体「翠嶺市」の施設データで試せます。', '開設判定と画像はデモ用のシナリオです。'],
    conditionTitle: 'デモで使う施設データ',
    conditions: ['画面上の施設名、点検期限、収容定員、開設記録はサンプルです。実際の避難情報は自治体の案内を確認してください。'],
    closingTitle: '平常時と災害時の表示を切り替える',
    closing: '公開デモの施設一覧から、点検状況と開設判断に必要な情報を確認できます。',
    related: ['gym-facility', 'quality-incident'],
    appStoreView: {
      previews: [
        {
          label: '施設一覧で点検・開設状況を見る',
          headline: ['平常時と災害時を切り替えて、', '施設の状況を見る。'],
          caption: '総合体育館や公民館を選び、平常時の点検期限と災害時の開設判定・収容定員を確認します。',
          image: phone('/images/demos/disaster-facilities/detail-01.jpg'),
          alt: '平常時の施設一覧と点検期限',
        },
        {
          label: '災害時の開設判定を見る',
          headline: ['避難所の開設判定と、収容定員を確認する。'],
          caption: '避難所の開設判定と、収容定員を確認する。',
          image: phone('/images/demos/disaster-facilities/detail-02.jpg'),
          alt: '災害時の施設一覧と避難所の開設判定',
        },
        {
          label: '開設条件の根拠を確認する',
          headline: ['現場画像と点検記録で、', '開設判断の根拠を追う。'],
          caption: 'インシデント画面で搬入口の車両、非常口の備品、発電機の点検記録を照合します。',
          image: phone('/images/demos/disaster-facilities/detail-03.jpg'),
          alt: '開設条件と関連する点検記録を表示したインシデント画面',
        },
      ],
      ctaSubtext: '登録不要・架空自治体「翠嶺市」のシナリオで体験',
      tipTitle: '体験のポイント',
      tipLead: '施設ごとの点検簿や写真を個別に探す作業を、開設条件と根拠記録の照合に置き換える流れを試せます。',
      tipNote: '※削減できる時間は業務や使い方によって異なります。まずはサンプルでお試しください。',
      guideToggleLabel: '詳しい操作手順を見る',
      guideHeading: 'デモの操作手順（所要時間：約2分）',
      guideSteps: [
        {
          title: '施設一覧で点検・開設状況を見る',
          body: '平常時と災害時の表示を切り替え、総合体育館や公民館の点検期限・開設判定・収容定員を確認します。',
        },
        {
          title: '開設条件の根拠を確認する',
          body: 'インシデント画面を開き、搬入口や非常口の画像と発電機の点検記録を照合して判断根拠を確認します。',
        },
      ],
      changeEyebrow: 'このデモでできること',
      changeTitle: ['点検期限の把握から開設判断の根拠確認まで、', '実際の流れをサンプルで体験。'],
      backgroundTitle: 'こんな業務で使えます',
      backgroundAudience: '自治体の防災担当・施設管理担当・危機管理部署の方へ',
      backgroundAudienceChips: ['防災担当', '施設管理', '危機管理', '自治体'],
      audienceImage: { ...consoleImage('/images/demos/disaster-facilities/detail-overview.jpg'), alt: '避難所の開設条件を現場画像と点検記録で照合する画面' },
      backgroundProblems: [
        '施設ごとの点検簿や現場写真が別々に管理され、災害時にすぐ見返せない。',
        '避難所を開設できるかどうかの判断根拠が、担当部署間で共有しにくい。',
        '平常時の点検期限の把握と、災害時の開設判断の情報が分断されている。',
      ],
      backgroundApproach: '平常時の点検記録と災害時の開設判定・現場画像を同じ画面で照合できます。',
      changeNote: '施設名・点検期限・開設判定は架空自治体のサンプルデータです。',
      detailsEyebrow: '詳しい操作方法',
      detailsTitle: 'デモの操作手順',
      detailsLead: '施設一覧の確認からインシデント画面での根拠照合まで試せます。',
      details: [],
      closingEyebrow: '自社で使う場合を考える',
      closingTitleLines: ['架空自治体のシナリオで、', '点検記録から開設判断まで。'],
      closingBodyLines: ['日頃の施設点検と災害時対応を比べながら操作してみてください。'],
      closingDetailTitle: '自社で使うときに考えたいこと',
      closingDetailBody: '開設判断に必要な点検項目や根拠を思い浮かべてみてください。',
      closingDetailLinkLabel: '防災施設コンソールを開く',
      closingReflectionItems: [
        {
          title: '平常時に追いたい点検期限',
          body: '非常用発電機や備蓄品など、期限切れを防ぎたい設備や点検項目を思い浮かべてください。',
        },
        {
          title: '開設前に確認したい現場条件',
          body: '搬入口の確保や非常口の安全など、避難所開設の前に必ず見たい条件を思い浮かべてください。',
        },
        {
          title: '庁内で共有したい判断根拠',
          body: '対策本部や関係部署へ、写真や記録と合わせてすぐ共有したい情報を思い浮かべてください。',
        },
      ],
    },
  },
  'construction-record': {
    eyebrow: '建設・現場の業務改善',
    title: ['現場写真から、報告書まで。'],
    intro: ['写真を整理し、報告書の下書きを確認。', '提出した日報を、管理側で確認できます。'],
    cta: '写真整理のデモを開く',
    heroImage: { src: '/images/demos/construction-record/top.png', width: 1066, height: 882 },
    previewTitle: '『聞く』と『探す』を無くす',
    meta: [
      ['使う人', '現場・事務'],
      ['体験の流れ', '3ステップ'],
      ['下書きの確認', '担当者が確認'],
    ],
    steps: [
      {
        headline: '写真を整理する',
        subtitle: '現場名・工種・日付で、ファイル名を付ける。',
        image: { src: '/images/demos/construction-record/01.jpg', width: 390, height: 844 },
        alt: '写真の整理画面',
      },
      {
        headline: '下書きを確認・修正する',
        subtitle: '日報サンプルを選んで試せます。',
        image: { src: '/images/demos/construction-record/02.jpg', width: 390, height: 844 },
        alt: '報告書の画面',
      },
      {
        headline: '管理側で確認する',
        subtitle: '届いた日報と、不足写真の依頼を見る。',
        image: { src: '/images/demos/construction-record/03.jpg', width: 390, height: 844 },
        alt: '管理側の画面',
      },
    ],
    changes: [
      ['写真を一枚ずつ探す', '写真を工種別に分類し、ファイル名を付ける'],
      ['報告書に貼り直して文章を書く', '下書きをもとに内容を確認・修正する'],
      ['提出後の確認や不足写真の依頼を個別に行う', '管理画面で提出内容と確認状況を見る'],
    ],
    conditionSummary: [
      '用意された写真と文章で試すデモです。',
      '提出・通知・催促はデモ内の操作で、実際の送信やサーバーへの保存は行いません。',
    ],
    conditionTitle: '体験の範囲と、写真を使う際の注意',
    conditions: [
      '写真整理と報告書のサンプルは、自分の写真やAPIキーを用意せずに試せます。分類結果や下書きには、用意された内容を使います。',
      '「提出」「通知」「催促」はデモ内の操作です。実際の担当者への送信や、業務データのサーバーへの保存は行いません。',
      '「要確認」は見直す箇所の例です。すべての誤りを検出する機能ではありません。下書き全体を担当者が確認してください。',
      '自分の写真を使う解析はサンプルとは別の機能です。画像がAI APIへ送信されるため、デモ内の利用案内を確認し、機密情報や個人情報を含む写真は使用しないでください。',
    ],
    closingTitle: 'サンプルで、写真整理から確認まで。',
    closing: '今の仕事と比べながら、操作してみてください。',
    related: ['approval-inspection', 'gym-facility'],
    appStoreView: {
      previews: [
        {
          label: '写真を整理する',
          headline: ['工種ごとに、', '写真を整理する。'],
          caption: '現場名・工種・日付で、ファイル名を付ける。',
          image: { src: '/images/demos/construction-record/01.jpg', width: 390, height: 844 },
          alt: '写真の整理画面',
        },
        {
          label: '下書きを確認・修正する',
          headline: ['報告書の下書きを、', '確認する。'],
          caption: '日報サンプルを選んで試せます。',
          image: { src: '/images/demos/construction-record/02.jpg', width: 390, height: 844 },
          alt: '報告書の画面',
        },
        {
          label: '管理側で確認する',
          headline: ['提出された日報を、', '確認する。'],
          caption: '届いた日報と、不足写真の依頼を見る。',
          image: { src: '/images/demos/construction-record/03.jpg', width: 390, height: 844 },
          alt: '管理側の画面',
        },
      ],
      capabilitySteps: [
        {
          step: '01',
          featureTag: '自動仕分け',
          roleTag: '現場',
          title: '散在写真を工種別に分類し、ファイル名を付ける',
          body: '写真をまとめて入れるだけで、工種（基礎・鉄筋・型枠など）ごとに整理されます。現場名・工種・日付を含むファイル名へ一括で変わる様子を確認できます。',
          image: { src: '/images/demos/construction-record/01.jpg', width: 390, height: 844 },
          alt: '写真の整理画面',
        },
        {
          step: '02',
          featureTag: '下書きの確認',
          roleTag: '事務所',
          title: '下書きをもとに報告書の内容を確認・修正する',
          body: '工種ごとに写真が並び、サンプルの報告文が下書きとして入ります。画面上で内容を見直し、必要な箇所を直してから提出へ進めます。',
          image: { src: '/images/demos/construction-record/02.jpg', width: 390, height: 844 },
          alt: '報告書の画面',
        },
        {
          step: '03',
          featureTag: '進捗の確認',
          roleTag: '管理者',
          title: '管理画面で提出内容と確認状況を一覧で見る',
          body: '現場から届いた日報を一覧で確認できます。不足写真の依頼や再確認も、画面上のボタンから試せます。',
          image: { src: '/images/demos/construction-record/03.jpg', width: 390, height: 844 },
          alt: '管理側の画面',
        },
      ],
      ctaSubtext: '登録不要・サンプル写真で今すぐ体験',
      tipTitle: '体験のポイント',
      tipLead: '探す・書き写す作業を、確認と仕上げに置き換える流れを試せます。',
      tipNote: '※削減できる時間は業務や使い方によって異なります。まずはサンプルでお試しください。',
      guideToggleLabel: '詳しい操作手順を見る',
      guideHeading: 'デモの操作手順（所要時間：約2分）',
      guideSteps: [
        {
          title: '写真を整理する',
          body: 'サンプル写真が表示された状態で「整理する」を押すと、工種別のファイル名へ変わります。',
        },
        {
          title: '下書きを確認・修正する',
          body: '「体験をはじめる」から進み、「サンプルで試す」で日報サンプルを選び、下書きを確認してから提出します。',
        },
        {
          title: '管理側で確認する',
          body: '管理画面で届いた日報を開き、不足写真の「催促」操作まで試せます。',
        },
      ],
      changeEyebrow: 'このデモでできること',
      changeTitle: ['写真の整理から報告書作成まで、', '実際の流れをサンプルで体験。'],
      backgroundTitle: 'こんな業務で使えます',
      backgroundAudience: '現場監督・事務担当者・工事責任者、業務改善を検討する経営者の方へ',
      backgroundAudienceChips: ['現場監督', '事務担当者', '工事責任者', '経営者'],
      audienceImage: {
        src: '/images/cases/cases-hero-visual04.png',
        alt: '現場の写真整理と、管理画面のイメージ',
        width: 1920,
        height: 1080,
      },
      backgroundProblems: [
        '現場作業が終わった後も、写真整理や報告書づくりが残っている。',
        '写真の名前だけでは内容がわからず、開き直したり現場に聞き直したりしている。',
        '報告内容の確認や不足写真の依頼が、電話や個別のやり取りに分かれている。',
      ],
      backgroundApproach:
        'このデモでは、写真を工種別に整理し、報告書の下書きを確認・修正して提出できます。管理側では、届いた日報を確認し、不足写真の依頼画面を見ることができます。',
      changeNote:
        '削減できる時間は業務や使い方によって異なります。このデモでは、写真整理と報告書作成の手順を試せます。',
      detailsEyebrow: '詳しい操作方法',
      detailsTitle: 'デモの操作手順',
      detailsLead: '写真整理から、日報の提出後の確認まで順番に試せます。',
      details: [
        {
          title: '写真を整理する',
          points: [
            {
              heading: '写真を工種別に整理する',
              body: '工種ごとの分類と、現場名・工種・日付を含むファイル名への変更を確認できます。',
              look: '写真の整理前と整理後を見比べる',
            },
          ],
          flow: '「整理する」を押し、工種別の分類とファイル名の変更を確認します。そのあと「報告書下書きへ」を選びます。',
          linkPath: '/photo',
          linkLabel: '写真整理のデモを開く',
        },
        {
          title: '下書きを確認・修正する',
          points: [
            {
              heading: '報告書の下書きを確認する',
              body: '写真付きの報告書に、作業内容や進捗などの下書きが入ります。内容を確認し、必要な箇所を修正できます。',
              look: '日報サンプルから下書きを表示する',
            },
            {
              heading: '提出前に内容を見直す',
              body: '下書きの「要確認」欄や写真、記載内容を見直し、修正してから帳票の確認へ進めます。',
              look: '要確認欄を修正して「確認する」へ進む',
            },
          ],
          flow: '「体験をはじめる」から進み、「サンプルで試す」で日報サンプルを選びます。下書きの内容を見直し、「確認する」から「提出する」へ進みます。',
          linkPath: '/report',
          linkLabel: '報告書のデモを開く',
        },
        {
          title: '管理側で確認する',
          points: [
            {
              heading: '提出された日報を確認する',
              body: '提出された日報を管理画面で開き、確認済みにする操作を試せます。不足写真の「催促」ボタンも見られます。',
              look: '届いた日報を開き、確認状況を見る',
            },
          ],
          flow: '管理画面「現場オペ」で通知の「日報が届きました」を開き、内容を確認します。不足写真の催促操作も試せます。',
          linkPath: '/ops',
          linkLabel: '管理側のデモを開く',
        },
      ],
      closingEyebrow: '自社で使う場合を考える',
      closingTitleLines: ['サンプルで、', '写真整理から確認まで。'],
      closingBodyLines: [
        '毎回書く項目や、現場に聞き直すことが多い項目。',
        '今の仕事と比べながら、操作してみてください。',
      ],
      closingDetailTitle: '自社で使うときに考えたいこと',
      closingDetailBody:
        '今の報告書で毎回書いている項目、現場への聞き直しが多い項目、提出前に確認したい項目を思い浮かべてみてください。どの作業を自動化し、どこを担当者が確認するかを検討できます。',
      closingDetailLinkLabel: '建設デモの入口を開く',
      closingReflectionItems: [
        {
          title: '毎回書いている項目',
          body: 'いまの報告書で、毎回同じように書いている欄を思い浮かべてみてください。',
        },
        {
          title: '聞き直しが多い項目',
          body: '現場への電話や確認が多い箇所が、整理や下書きでどう変わるかを見てください。',
        },
        {
          title: '提出前に確認したい項目',
          body: '提出前に必ず見たいポイントを、デモの確認画面と結びつけて考えてみてください。',
        },
      ],
    },
  },
  'internal-knowledge': {
    eyebrow: '社内規程・マニュアル',
    title: ['社内規程に、聞いてみる。'],
    intro: ['知りたいことを質問すると、', '回答と必要な手続き、根拠となる規程を確認できます。'],
    cta: '規程への質問を試す',
    heroImage: consoleImage('/images/demos/internal-knowledge/detail-overview.jpg'),
    previewTitle: '質問から、回答と根拠の確認まで',
    meta: [
      ['使う人', '社員・総務・人事'],
      ['体験の流れ', '3ステップ'],
      ['人が確認する点', '該当する規程の条文'],
    ],
    steps: [
      {
        headline: '知りたいことを質問',
        subtitle: '用意された質問を選ぶか、知りたいことを入力します。',
        image: phone('/images/demos/internal-knowledge/01.jpg'),
        alt: '用意された質問から試せます。',
      },
      {
        headline: '回答と手続きを確認',
        subtitle: '回答の要点と条件、必要な申請や承認を確認します。',
        image: phone('/images/demos/internal-knowledge/02.jpg'),
        alt: '条件や必要な申請を確認。',
      },
      {
        headline: '根拠の規程を確認',
        subtitle: '「根拠を見る」から、該当する条文と理由を確認します。',
        image: phone('/images/demos/internal-knowledge/03.jpg'),
        alt: '該当する規程を開く。',
      },
    ],
    changes: [
      ['規程を開いて該当箇所を探す', '質問して回答と条件を確認する'],
      ['必要な手続きを文書から拾う', '申請や承認の手順をまとめて確認する'],
      ['回答の根拠を改めて探す', '回答から該当する条文を確認する'],
    ],
    conditionSummary: [
      '架空の会社のサンプル規程ですぐ試せます。',
      'サンプルモードではAPIキーは不要です。',
    ],
    conditionTitle: '利用条件・データを使う際の注意',
    conditions: [
      '架空の会社の規程を使います。サンプルモードの回答は、用意された回答または規程検索をもとに表示し、外部のAI APIは呼び出しません。',
      '回答に表示される申請や承認は手続きの案内です。自社の規程や運用にそのまま適用せず、担当部署に確認してください。',
      '自社文書の追加は「標準規程」から、接続方法の切り替えは「設定」から確認できます。追加した文書は、このタブのセッションに保持されます。',
      'APIキーや体験コードを使うモードでは、質問や関連する文書の内容を外部AIへ送信します。接続先と利用条件を確認し、機密情報や個人情報を含む内容は入力しないでください。',
    ],
    closingTitle: '実際に試してみる',
    closing: 'サンプル規程で、質問から根拠まで確認できます。',
    related: ['construction-record', 'quality-incident', 'kaigo-handoff'],
    appStoreView: {
      previews: [
        {
          label: '知りたいことを質問',
          headline: ['知りたいことを、', 'そのまま質問する。'],
          caption: '用意された質問を選ぶか、知りたいことを入力します。',
          image: phone('/images/demos/internal-knowledge/detail-01.jpg'),
          alt: '用意された質問から試せます。',
        },
        {
          label: '回答と手続きを確認',
          headline: ['回答と必要な手続きを、', 'まとめて確認する。'],
          caption: '回答の要点と条件、必要な申請や承認を確認します。',
          image: phone('/images/demos/internal-knowledge/detail-02.jpg'),
          alt: '条件や必要な申請を確認。',
        },
        {
          label: '根拠の規程を確認',
          headline: ['根拠となる規程を、', 'すぐ開いて確認する。'],
          caption: '「根拠を見る」から、該当する条文と理由を確認します。',
          image: phone('/images/demos/internal-knowledge/detail-03.jpg'),
          alt: '該当する規程を開く。',
        },
      ],
      ctaSubtext: '登録不要・サンプル規程で今すぐ体験',
      tipTitle: '体験のポイント',
      tipLead: '規程集から該当箇所を探す作業を、質問と根拠の確認に置き換える流れを試せます。',
      tipNote: '※削減できる時間は業務や使い方によって異なります。まずはサンプルでお試しください。',
      guideToggleLabel: '詳しい操作手順を見る',
      guideHeading: 'デモの操作手順（所要時間：約2分）',
      guideSteps: [
        {
          title: '知りたいことを質問',
          body: '用意された質問を選ぶか入力欄から質問を送ると、サンプル規程をもとに回答が表示されます。',
        },
        {
          title: '回答と手続きを確認',
          body: '表示された回答の要点と条件を読み、必要な申請や承認の手順を確認します。',
        },
        {
          title: '根拠の規程を確認',
          body: '「根拠を見る」を押すと該当する条文が開き、サンプルモードでは外部送信せずに確認できます。',
        },
      ],
      changeEyebrow: 'このデモでできること',
      changeTitle: ['規程の検索から手続きと根拠の確認まで、', '実際の流れをサンプルで体験。'],
      backgroundTitle: 'こんな業務で使えます',
      backgroundAudience: '社員・総務・人事・情シス担当者の方へ',
      backgroundAudienceChips: ['社員', '総務', '人事', '情シス'],
      audienceImage: { ...consoleImage('/images/demos/internal-knowledge/detail-overview.jpg'), alt: '規程に関する質問への回答と根拠を確認する画面' },
      backgroundProblems: [
        '規程やマニュアルが複数ファイルに分かれており、該当箇所を探すのに時間がかかっている。',
        '同じような手続きの質問が、総務や人事へ何度も寄せられている。',
        '回答の根拠となる条文を改めて探して、確認し直す手間が発生している。',
      ],
      backgroundApproach: '質問から回答・手続き・根拠条文の確認までを一つの画面で試せます。',
      changeNote: 'サンプルモードでは外部のAI APIは呼び出しません。',
      detailsEyebrow: '詳しい操作方法',
      detailsTitle: 'デモの操作手順',
      detailsLead: '質問から根拠条文の確認まで順番に試せます。',
      details: [],
      closingEyebrow: '自社で使う場合を考える',
      closingTitleLines: ['サンプル規程で、', '質問から根拠まで。'],
      closingBodyLines: ['自社の規程や問い合わせと比べながら操作してみてください。'],
      closingDetailTitle: '自社で使うときに考えたいこと',
      closingDetailBody: 'よく聞かれる質問や参照する規程を思い浮かべてみてください。',
      closingDetailLinkLabel: '規程への質問を試す',
      closingReflectionItems: [
        {
          title: 'よく聞かれる質問',
          body: '総務や人事へ繰り返し届く、休暇や経費などの定番の質問を思い浮かべてください。',
        },
        {
          title: '探すのに時間がかかる規程',
          body: '改定履歴や別紙が多く、該当条文を見つけにくい文書を思い浮かべてください。',
        },
        {
          title: '担当部署が確認したい手続き',
          body: '案内だけでなく最終確認や例外判断が必要な申請を思い浮かべてください。',
        },
      ],
    },
  },
  'quality-incident': {
    eyebrow: '製造・品質',
    title: ['品質トラブルの原因と、是正内容を確認する。'],
    intro: ['不具合の発見から、原因の調査、是正・承認まで。', '架空の事例で、対応の手順を試せます。'],
    cta: '品質管理のデモを開く',
    heroImage: consoleImage('/images/demos/quality-incident/detail-overview.jpg'),
    previewTitle: '発見から、原因候補と是正まで',
    meta: [
      ['使う人', '品質・製造'],
      ['体験の流れ', '3ステップ'],
      ['人が確認する点', '原因の判断と是正承認'],
    ],
    steps: [
      {
        headline: '不具合の状況を確認',
        subtitle: '優先案件から詳細を開き、状況と分析結果を確認します。',
        image: phone('/images/demos/quality-incident/01.jpg'),
        alt: '優先して対応する案件を確認。',
      },
      {
        headline: '原因の候補を見比べる',
        subtitle: '根拠付きの候補を並べて比較します。自動で原因は確定しません。',
        image: phone('/images/demos/quality-incident/02.jpg'),
        alt: '原因候補と、その根拠を確認。',
      },
      {
        headline: '是正と承認の手順を確認',
        subtitle: '処置内容と記録を確認し、デモ内の提出操作まで試せます。',
        image: phone('/images/demos/quality-incident/03.jpg'),
        alt: '処置内容と記録を確認。',
      },
    ],
    changes: [
      ['不具合の記録を紙やメールから探す', '優先案件から状況を同じ画面で確認する'],
      ['原因の候補を個別に調べる', '根拠付きの候補を並べて比較する'],
      ['是正と承認の手順が分かれている', '是正内容の確認からデモ内の提出まで辿る'],
    ],
    conditionSummary: [
      '架空の工場を使った、用意された事例のデモです。原因候補は表示されますが、原因を自動で確定するものではありません。',
      'PDF保存では印刷プレビューが開きます。提出はデモ内の通知のみです。',
    ],
    conditionTitle: '利用条件・データを使う際の注意',
    conditions: [
      '架空の工場・固定シナリオを使います。表示される原因候補は説明用であり、原因を自動で確定する機能ではありません。',
      'PDF保存では印刷プレビューが開きます。提出はデモ内の通知のみで、実際の送信や業務データの保管は行いません。',
      '画面上の分析結果や処置案はサンプルです。自社の品質管理にそのまま適用しないでください。',
      '実際の判断・承認は担当者が行ってください。',
    ],
    closingTitle: '実際に試してみる',
    closing: '架空の事例で、発見から是正までの流れを確認できます。',
    related: ['approval-inspection', 'internal-knowledge', 'kaigo-handoff'],
    appStoreView: {
      previews: [
        {
          label: '不具合の状況を確認',
          headline: ['優先案件から、', '状況を確認する。'],
          caption: '優先案件から詳細を開き、状況と分析結果を確認します。',
          image: phone('/images/demos/quality-incident/detail-01.jpg'),
          alt: '優先して対応する案件を確認。',
        },
        {
          label: '原因の候補を見比べる',
          headline: ['根拠付きの候補を、', '並べて比べる。'],
          caption: '根拠付きの候補を並べて比較します。自動で原因は確定しません。',
          image: phone('/images/demos/quality-incident/detail-02.jpg'),
          alt: '原因候補と、その根拠を確認。',
        },
        {
          label: '是正と承認の手順を確認',
          headline: ['是正内容と記録を、', '確認して提出する。'],
          caption: '処置内容と記録を確認し、デモ内の提出操作まで試せます。',
          image: phone('/images/demos/quality-incident/detail-03.jpg'),
          alt: '処置内容と記録を確認。',
        },
      ],
      ctaSubtext: '登録不要・架空工場の不具合事例で今すぐ体験',
      tipTitle: '体験のポイント',
      tipLead: '紙やメールから不具合記録を集める作業を、原因候補の比較と是正確認に置き換える流れを試せます。',
      tipNote: '※削減できる時間は業務や使い方によって異なります。まずはサンプルでお試しください。',
      guideToggleLabel: '詳しい操作手順を見る',
      guideHeading: 'デモの操作手順（所要時間：約2分）',
      guideSteps: [
        {
          title: '不具合の状況を確認',
          body: '一覧から優先案件を開き、発生状況と分析結果を確認します。',
        },
        {
          title: '原因の候補を見比べる',
          body: '表示された原因候補と根拠を見比べ、どの要因を優先して確認するかを判断します。',
        },
        {
          title: '是正と承認の手順を確認',
          body: '処置内容と記録を確認し、PDF保存や提出操作を試せます（実際の送信やサーバー保存は行いません）。',
        },
      ],
      changeEyebrow: 'このデモでできること',
      changeTitle: ['不具合の確認から原因比較と是正まで、', '実際の流れをサンプルで体験。'],
      backgroundTitle: 'こんな業務で使えます',
      backgroundAudience: '品質管理・製造現場・工場責任者の方へ',
      backgroundAudienceChips: ['品質管理', '製造現場', '生産技術', '工場長'],
      audienceImage: { ...consoleImage('/images/demos/quality-incident/detail-overview.jpg'), alt: '不具合の是正内容と対応状況を確認する画面' },
      backgroundProblems: [
        '不具合の発生記録や写真、過去の類似案件が紙やメールに散らばっている。',
        '原因の切り分けが担当者の経験頼みになり、根拠の整理に時間がかかる。',
        '是正処置の記録から承認までの手順が分かれ、進捗を追いにくい。',
      ],
      backgroundApproach: '不具合状況・原因候補・是正承認までを同じ画面の流れで確認できます。',
      changeNote: '原因の確定や最終承認は担当者が行います。',
      detailsEyebrow: '詳しい操作方法',
      detailsTitle: 'デモの操作手順',
      detailsLead: '発見から原因候補の比較、是正まで順番に試せます。',
      details: [],
      closingEyebrow: '自社で使う場合を考える',
      closingTitleLines: ['架空の事例で、', '発見から是正まで。'],
      closingBodyLines: ['自社の品質対応フローと比べながら操作してみてください。'],
      closingDetailTitle: '自社で使うときに考えたいこと',
      closingDetailBody: '記録の集約や原因比較のポイントを思い浮かべてみてください。',
      closingDetailLinkLabel: '品質管理のデモを開く',
      closingReflectionItems: [
        {
          title: '初動で集める情報',
          body: '不具合が起きた直後に、現場や検査から集めている記録を思い浮かべてください。',
        },
        {
          title: '根拠を添えたい原因判断',
          body: '過去の傾向やデータと照らし合わせて比較したい要因を思い浮かべてください。',
        },
        {
          title: '承認前に必ず見る項目',
          body: '是正処置を確定する前に、責任者が確認しておきたい記録を思い浮かべてください。',
        },
      ],
    },
  },
  'logistics-dispatch': {
    eyebrow: '運送・配車',
    title: ['空で戻る車に、積める荷物がないか探す。'],
    intro: ['配車状況と帰り荷の候補を確認できます。', '積む荷物は担当者が決めます。'],
    cta: '配車のデモを開く',
    heroImage: consoleImage('/images/demos/logistics-dispatch/detail-overview.jpg'),
    previewTitle: '今日の手配から、帰り荷の選定まで',
    meta: [
      ['使う人', '配車・運行管理'],
      ['体験の流れ', '3ステップ'],
      ['人が確認する点', '積む荷物の最終判断'],
    ],
    steps: [
      {
        headline: '今日の手配を確認',
        subtitle: '受注と配車盤を開き、今日の件数と状況を確認します。',
        image: phone('/images/demos/logistics-dispatch/01.jpg'),
        alt: '受注一覧と配車盤を見る。',
      },
      {
        headline: '帰り荷の候補を選ぶ',
        subtitle: '載せる／載せないを担当者が決めます。自動配車はしません。',
        image: phone('/images/demos/logistics-dispatch/02.jpg'),
        alt: '候補を積むかどうか決める。',
      },
      {
        headline: '確認事項を見直す',
        subtitle: '休息時間やFAXなど、人が見る項目を確認します。',
        image: phone('/images/demos/logistics-dispatch/03.jpg'),
        alt: '休息時間やFAXの確認。',
      },
    ],
    changes: [
      ['依頼と空車の情報が入口ごとに分かれる', '今日の手配と配車盤を同じ画面で確認する'],
      ['帰り荷の候補を電話や表で探す', '候補を見て載せるかどうかを決める'],
      ['休息やFAXの確認が後回しになる', '未確認の項目をまとめて見直す'],
    ],
    conditionSummary: [
      '架空の依頼と車両を使ったデモです。APIへの接続は不要です。',
      '自動配車や運賃の確定は行いません。',
    ],
    conditionTitle: '利用条件・データを使う際の注意',
    conditions: [
      '架空の依頼・車両データを使います。APIキーは不要です。',
      '自動配車や運賃の確定は行いません。積む荷物は担当者が判断します。',
      '実際の送信や業務データのサーバーへの保存は行いません。',
    ],
    closingTitle: '実際に試してみる',
    closing: '架空の配車データで、帰り荷の選定を試せます。',
    related: ['construction-record', 'approval-inspection'],
    appStoreView: {
      previews: [
        {
          label: '今日の手配を確認',
          headline: ['受注と配車盤で、', '今日の状況を見る。'],
          caption: '受注と配車盤を開き、今日の件数と状況を確認します。',
          image: phone('/images/demos/logistics-dispatch/detail-01.jpg'),
          alt: '受注一覧と配車盤を見る。',
        },
        {
          label: '帰り荷の候補を選ぶ',
          headline: ['帰り荷の候補から、', '積む荷物を決める。'],
          caption: '載せる／載せないを担当者が決めます。自動配車はしません。',
          image: phone('/images/demos/logistics-dispatch/detail-02.jpg'),
          alt: '候補を積むかどうか決める。',
        },
        {
          label: '確認事項を見直す',
          headline: ['休息時間やFAXを、', 'まとめて確認する。'],
          caption: '休息時間やFAXなど、人が見る項目を確認します。',
          image: phone('/images/demos/logistics-dispatch/detail-03.jpg'),
          alt: '休息時間やFAXの確認。',
        },
      ],
      ctaSubtext: '登録不要・架空の配車データで今すぐ体験',
      tipTitle: '体験のポイント',
      tipLead: '電話や表で空車と帰り荷を突き合わせる作業を、候補の比較と判断に置き換える流れを試せます。',
      tipNote: '※削減できる時間は業務や使い方によって異なります。まずはサンプルでお試しください。',
      guideToggleLabel: '詳しい操作手順を見る',
      guideHeading: 'デモの操作手順（所要時間：約2分）',
      guideSteps: [
        {
          title: '今日の手配を確認',
          body: '受注一覧と配車盤を開き、当日の配車件数と空車の状況を確認します。',
        },
        {
          title: '帰り荷の候補を選ぶ',
          body: '表示された帰り荷の候補を見比べ、載せるかどうかを担当者の判断で選びます。',
        },
        {
          title: '確認事項を見直す',
          body: '休息時間やFAXなどの未確認項目を見直します（実際の送信やサーバー保存は行いません）。',
        },
      ],
      changeEyebrow: 'このデモでできること',
      changeTitle: ['配車状況の確認から帰り荷の選定まで、', '実際の流れをサンプルで体験。'],
      backgroundTitle: 'こんな業務で使えます',
      backgroundAudience: '配車担当・運行管理者・運送会社の現場責任者の方へ',
      backgroundAudienceChips: ['配車担当', '運行管理', '営業所長', '経営者'],
      audienceImage: { ...consoleImage('/images/demos/logistics-dispatch/detail-overview.jpg'), alt: '受注一覧と配車盤を並べて確認する画面' },
      backgroundProblems: [
        '受注依頼と空車の状況がFAXや電話、表に分かれており全体を見渡しにくい。',
        '空で戻る車に積める帰り荷を探すのに、都度やり取りや照合が必要になっている。',
        '休息時間や未確認のFAXなど、見落としを防ぎたい項目の確認が後回しになりやすい。',
      ],
      backgroundApproach: '今日の手配、帰り荷候補の選定、確認事項の見直しを続けて確認できます。',
      changeNote: '自動配車や運賃の確定は行わず、担当者が判断します。',
      detailsEyebrow: '詳しい操作方法',
      detailsTitle: 'デモの操作手順',
      detailsLead: '今日の手配から帰り荷の選定、確認事項の見直しまで順番に試せます。',
      details: [],
      closingEyebrow: '自社で使う場合を考える',
      closingTitleLines: ['架空の配車データで、', '帰り荷の選定まで。'],
      closingBodyLines: ['日々の配車組みと比べながら操作してみてください。'],
      closingDetailTitle: '自社で使うときに考えたいこと',
      closingDetailBody: '空車の把握や帰り荷判断の条件を思い浮かべてみてください。',
      closingDetailLinkLabel: '配車のデモを開く',
      closingReflectionItems: [
        {
          title: '空車が出やすい便',
          body: '片道輸送になりやすく、帰り荷を探している路線や時間帯を思い浮かべてください。',
        },
        {
          title: '積むか迷うときの条件',
          body: '荷姿や積載量、到着時刻など、配車担当が必ず見比べる条件を思い浮かべてください。',
        },
        {
          title: '出発前に確認したい項目',
          body: '休息時間やFAXの指示など、手配確定前に見落としを防ぎたい点を思い浮かべてください。',
        },
      ],
    },
  },
  'approval-inspection': {
    eyebrow: '製造・受入検査',
    title: ['図面と材料証明書を照合して、確認・承認まで。'],
    intro: ['照合結果と保留理由、承認記録を確認できます。', 'タブを切り替えて、各画面をご覧ください。'],
    cta: '受入検査の画面を見る',
    heroImage: consoleImage('/images/demos/approval-inspection/detail-overview.jpg'),
    previewTitle: '照合から、保留理由と承認まで',
    meta: [
      ['使う人', '検査・品質'],
      ['体験の流れ', '3ステップ'],
      ['人が確認する点', '保留理由と承認判断'],
    ],
    steps: [
      {
        headline: '図面と証明書を照合',
        subtitle: '一致・要確認・記載なしの結果を整理した画面を見ます。',
        image: phone('/images/demos/approval-inspection/01.jpg'),
        alt: '照合結果を確認。',
      },
      {
        headline: '保留の理由を確認',
        subtitle: '確認が必要な項目と、その理由が一覧で並びます。',
        image: phone('/images/demos/approval-inspection/02.jpg'),
        alt: '保留一覧で確認。',
      },
      {
        headline: '承認と基準改定を見る',
        subtitle: '承認記録から基準改定までの画面を順に確認します。',
        image: phone('/images/demos/approval-inspection/03.jpg'),
        alt: '承認時の確認内容を見る。',
      },
    ],
    changes: [
      ['図面と証明書を別々に見比べる', '照合結果を同じ画面で確認する'],
      ['保留の理由を口頭やメモで残す', '保留理由を一覧で確認する'],
      ['承認と基準改定の記録を探す', '承認記録と基準改定の画面を辿る'],
    ],
    conditionSummary: [
      '架空の案件を使った画面紹介です。タブを切り替えて、照合・保留・承認・基準改定の画面をご覧ください。',
      '画像内のボタンは操作できません。保存や送信は行いません。',
    ],
    conditionTitle: '利用条件・データを使う際の注意',
    conditions: [
      '架空の案件データを使った画面紹介です。デモ内には4つのタブ（照合・保留・承認・基準改定）があり、紹介カードでは主な3場面を示しています。',
      '画像内のボタンや入力欄は操作できません。実際の承認・保存・送信は行われません。',
      '表示内容は説明用のサンプルです。自社の検査基準や運用にそのまま適用しないでください。',
      '体験の入口から各画面を開き、照合から承認までの流れを確認できます。',
    ],
    closingTitle: '実際に試してみる',
    closing: '画面紹介で、照合から承認までの流れを確認できます。',
    related: ['quality-incident', 'construction-record', 'internal-knowledge'],
    appStoreView: {
      previews: [
        {
          label: '図面と証明書を照合',
          headline: ['図面と証明書の、', '照合結果を見る。'],
          caption: '一致・要確認・記載なしの結果を整理した画面を見ます。',
          image: phone('/images/demos/approval-inspection/detail-01.jpg'),
          alt: '照合結果を確認。',
        },
        {
          label: '保留の理由を確認',
          headline: ['確認が必要な項目を、', '保留一覧で見る。'],
          caption: '確認が必要な項目と、その理由が一覧で並びます。',
          image: phone('/images/demos/approval-inspection/detail-02.jpg'),
          alt: '保留一覧で確認。',
        },
        {
          label: '承認と基準改定を見る',
          headline: ['承認記録と基準改定を、', '順に確認する。'],
          caption: '承認記録から基準改定までの画面を順に確認します。',
          image: phone('/images/demos/approval-inspection/detail-03.jpg'),
          alt: '承認時の確認内容を見る。',
        },
      ],
      ctaSubtext: '登録不要・架空案件の画面紹介を今すぐ閲覧',
      tipTitle: '体験のポイント',
      tipLead: '図面と材料証明書を目視で突き合わせる作業を、照合結果と保留理由の確認に置き換える流れを見られます。',
      tipNote: '※削減できる時間は業務や使い方によって異なります。まずは画面紹介でお試しください。',
      guideToggleLabel: '詳しい操作手順を見る',
      guideHeading: 'デモの操作手順（所要時間：約2分）',
      guideSteps: [
        {
          title: '図面と証明書を照合',
          body: '「照合」タブを開き、一致・要確認・記載なしに分かれた照合結果を確認します。',
        },
        {
          title: '保留の理由を確認',
          body: '「保留」タブへ切り替え、確認が必要な項目とその理由が一覧で並ぶ画面を見ます。',
        },
        {
          title: '承認と基準改定を見る',
          body: '「承認」「基準改定」タブを順に開き、承認記録の流れを確認します（画面紹介のため保存や送信は行いません）。',
        },
      ],
      changeEyebrow: 'このデモでできること',
      changeTitle: ['図面と証明書の照合から承認記録まで、', '実際の流れをサンプルで体験。'],
      backgroundTitle: 'こんな業務で使えます',
      backgroundAudience: '受入検査・品質保証・購買担当者の方へ',
      backgroundAudienceChips: ['受入検査', '品質保証', '製造管理', '購買'],
      audienceImage: { ...consoleImage('/images/demos/approval-inspection/detail-overview.jpg'), alt: '図面と材料証明書の照合結果を確認する画面' },
      backgroundProblems: [
        '図面と材料証明書を紙やPDFで並べて見比べる作業に時間がかかっている。',
        '保留にした理由や確認待ちの内容が、口頭や個別メモに埋もれやすい。',
        '承認した記録や検査基準の改定履歴を、後から追い直すのに手間がかかる。',
      ],
      backgroundApproach: '照合・保留・承認・基準改定の4つのタブで検査の流れを確認できます。',
      changeNote: '画面紹介のため、実際の承認・保存・送信は行われません。',
      detailsEyebrow: '詳しい操作方法',
      detailsTitle: 'デモの操作手順',
      detailsLead: '照合から保留、承認、基準改定までタブを切り替えて確認できます。',
      details: [],
      closingEyebrow: '自社で使う場合を考える',
      closingTitleLines: ['画面紹介で、', '照合から承認まで。'],
      closingBodyLines: ['自社の受入検査フローと比べながら確認してみてください。'],
      closingDetailTitle: '自社で使うときに考えたいこと',
      closingDetailBody: '照合項目や保留基準を思い浮かべてみてください。',
      closingDetailLinkLabel: '受入検査の画面を見る',
      closingReflectionItems: [
        {
          title: '見落としやすい照合項目',
          body: '材質や寸法、規格番号など、目視確認で負担が大きい項目を思い浮かべてください。',
        },
        {
          title: '保留にしやすい判断基準',
          body: '記載漏れや数値の揺れなど、現場で一旦保留にして確認しているケースを思い浮かべてください。',
        },
        {
          title: '記録を残したい承認履歴',
          body: '監査や問い合わせに備えて、誰がいつ確認したか残したい記録を思い浮かべてください。',
        },
      ],
    },
  },
  'kaigo-handoff': {
    eyebrow: '介護・記録',
    title: ['申し送りから、日々の記録まで。'],
    intro: ['申し送り・面談・日報。', 'それぞれの記録をまとめ、内容を確認する操作を試せます。'],
    cta: '介護記録のデモを開く',
    heroImage: consoleImage('/images/demos/kaigo-handoff/detail-overview.jpg'),
    previewTitle: '申し送りから、面談・日報まで',
    meta: [
      ['使う人', '介護職員'],
      ['体験の流れ', '3ステップ'],
      ['人が確認する点', '記録内容と要確認欄'],
    ],
    steps: [
      {
        headline: '申し送りを記録する',
        subtitle: '時刻枠を録音または入力し、内容を確認して提出します。',
        image: phone('/images/demos/kaigo-handoff/01.jpg'),
        alt: '録音する',
      },
      {
        headline: '面談の内容を見直す',
        subtitle: '録音または入力から経過記録へまとめ、要確認欄を直します。',
        image: phone('/images/demos/kaigo-handoff/02.jpg'),
        alt: '面談から経過記録を作る。',
      },
      {
        headline: '日報にまとめて確認',
        subtitle: '提出物を確認し、フロアの日報欄への反映を試せます。',
        image: phone('/images/demos/kaigo-handoff/03.jpg'),
        alt: '提出された記録を確認。',
      },
    ],
    changes: [
      ['申し送りを紙や口頭だけに残す', '時刻枠ごとに記録し、内容を確認して提出する'],
      ['面談メモを後から書き直す', '会話から経過記録を清書し、要確認を直す'],
      ['日報への反映を別作業で行う', '提出物の確認から日報欄まで辿る'],
    ],
    conditionSummary: [
      '架空の利用者データで試せます。録音画面では、用意された会話や入力した内容を使います。',
      '記録はブラウザの sessionStorage に保持されます。実際の送信は行いません。',
    ],
    conditionTitle: '利用条件・データを使う際の注意',
    conditions: [
      '架空の利用者データを使います。録音は枠タップまたは入力の演出であり、実マイク録音が必須ではありません。',
      '記録はブラウザの sessionStorage に保持されます。タブを閉じたり再読み込みすると消えることがあります。',
      '実際の送信や、施設システムの本番保存は行いません。',
      '表示される記録内容はサンプルです。実運用の記録ルールにそのまま適用しないでください。',
    ],
    closingTitle: '実際に試してみる',
    closing: '架空のデータで、申し送りから日報までの流れを試せます。',
    related: ['internal-knowledge', 'gym-facility', 'quality-incident'],
    appStoreView: {
      previews: [
        {
          label: '申し送りを記録する',
          headline: ['時刻枠ごとに、', '申し送りを記録する。'],
          caption: '時刻枠を録音または入力し、内容を確認して提出します。',
          image: phone('/images/demos/kaigo-handoff/detail-01.jpg'),
          alt: '録音する',
        },
        {
          label: '面談の内容を見直す',
          headline: ['面談の記録を、', '経過記録へまとめる。'],
          caption: '録音または入力から経過記録へまとめ、要確認欄を直します。',
          image: phone('/images/demos/kaigo-handoff/detail-02.jpg'),
          alt: '面談から経過記録を作る。',
        },
        {
          label: '日報にまとめて確認',
          headline: ['提出された記録を、', '日報欄へ反映する。'],
          caption: '提出物を確認し、フロアの日報欄への反映を試せます。',
          image: phone('/images/demos/kaigo-handoff/detail-03.jpg'),
          alt: '提出された記録を確認。',
        },
      ],
      ctaSubtext: '登録不要・架空の利用者データで今すぐ体験',
      tipTitle: '体験のポイント',
      tipLead: 'メモから清書し直す記録作業を、下書きの確認と仕上げに置き換える流れを試せます。',
      tipNote: '※削減できる時間は業務や使い方によって異なります。まずはサンプルでお試しください。',
      guideToggleLabel: '詳しい操作手順を見る',
      guideHeading: 'デモの操作手順（所要時間：約2分）',
      guideSteps: [
        {
          title: '申し送りを記録する',
          body: '時刻枠を選んで録音または入力を行い、まとまった内容を確認して提出します。',
        },
        {
          title: '面談の内容を見直す',
          body: '面談の会話から作られた経過記録を開き、要確認欄を見直して修正します。',
        },
        {
          title: '日報にまとめて確認',
          body: '提出物を確認し、フロアの日報欄への反映を試せます（ブラウザ内のみで実際の送信は行いません）。',
        },
      ],
      changeEyebrow: 'このデモでできること',
      changeTitle: ['申し送りから面談記録・日報の反映まで、', '実際の流れをサンプルで体験。'],
      backgroundTitle: 'こんな業務で使えます',
      backgroundAudience: '介護職員・フロアリーダー・施設長の方へ',
      backgroundAudienceChips: ['介護職員', 'リーダー', 'ケアマネ', '施設長'],
      audienceImage: { ...consoleImage('/images/demos/kaigo-handoff/detail-overview.jpg'), alt: '介護の記録を一覧で確認する日報画面' },
      backgroundProblems: [
        '申し送りや面談のメモを、シフトの合間や退勤後に書き直す負担が残っている。',
        '口頭や紙メモに頼ると、次のシフトへ伝えるべき変化が漏れやすい。',
        '個別の記録からフロアの日報へ転記する二度手間が毎日発生している。',
      ],
      backgroundApproach: '申し送り・面談・日報の3種類の記録を続けて確認できます。',
      changeNote: '記録はブラウザの sessionStorage に保持され、本番保存や送信は行いません。',
      detailsEyebrow: '詳しい操作方法',
      detailsTitle: 'デモの操作手順',
      detailsLead: '申し送りから面談、日報まで順番に試せます。',
      details: [],
      closingEyebrow: '自社で使う場合を考える',
      closingTitleLines: ['架空のデータで、', '申し送りから日報まで。'],
      closingBodyLines: ['日々の介護記録と比べながら操作してみてください。'],
      closingDetailTitle: '自社で使うときに考えたいこと',
      closingDetailBody: '毎日書く記録や申し送りの観点を思い浮かべてみてください。',
      closingDetailLinkLabel: '介護記録のデモを開く',
      closingReflectionItems: [
        {
          title: 'シフト交代で伝える項目',
          body: '次の時間帯の職員へ必ず引き継ぎたい、食事や体調などの変化を思い浮かべてください。',
        },
        {
          title: '清書に時間がかかる記録',
          body: '面談メモや経過記録など、後から文章に整えている作業を思い浮かべてください。',
        },
        {
          title: '日報へ転記している内容',
          body: '個別記録とフロア日報の両方に書いている重複項目を思い浮かべてください。',
        },
      ],
    },
  },
  'gym-facility': {
    eyebrow: '指定管理・施設',
    title: ['体育館の利用状況と、設備の記録を確認する。'],
    intro: ['施設の利用可否や、設備ごとの記録を確認できます。', '画像を見て、対応が必要か判断する操作も試せます。'],
    cta: '施設管理のデモを開く',
    heroImage: consoleImage('/images/demos/gym-facility/detail-overview.jpg'),
    previewTitle: '利用状況から、設備記録と画像確認まで',
    meta: [
      ['使う人', '指定管理者・施設担当'],
      ['体験の流れ', '3ステップ'],
      ['人が確認する点', '画像を見て対応要否を判断'],
    ],
    steps: [
      {
        headline: '利用できるか確認',
        subtitle: '施設の状況と、要対応の項目を確認します。',
        image: phone('/images/demos/gym-facility/01.jpg'),
        alt: '施設の状況と要対応の項目を確認。',
      },
      {
        headline: '設備の記録を開く',
        subtitle: '場所・設備ごとの点検や対応の履歴を確認します。',
        image: phone('/images/demos/gym-facility/02.jpg'),
        alt: '場所・設備一覧から記録を開く。',
      },
      {
        headline: '画像で対応を記録',
        subtitle: '画像を見て、対応が必要か／問題なしかをデモ内で記録します。',
        image: phone('/images/demos/gym-facility/03.jpg'),
        alt: '対応が必要か、問題なしかを選ぶ。',
      },
    ],
    changes: [
      ['施設の状態が表やメモに散らばる', '利用状況と要対応を同じ画面で確認する'],
      ['設備の履歴を別ファイルで探す', '場所・設備の記録を一覧から開く'],
      ['画像確認の結果が残らない', '対応要否をデモ内で記録し、やり直しも試す'],
    ],
    conditionSummary: [
      '架空の施設を使い、日時を固定したデモです。',
      '画像の判定はタブ内のみです。リロードで消え、送信・本番保管は行いません。',
    ],
    conditionTitle: '利用条件・データを使う際の注意',
    conditions: [
      '架空の指定管理施設・固定日時のデモです。',
      '画像の判定結果はこのタブ内のみです。リロードすると消え、送信や本番保管は行いません。',
      '表示内容は説明用です。実施設の運用判断にそのまま適用しないでください。',
    ],
    closingTitle: '実際に試してみる',
    closing: '架空の施設データで、状況確認から画像判定まで試せます。',
    related: ['construction-record', 'kaigo-handoff', 'internal-knowledge'],
    appStoreView: {
      previews: [
        {
          label: '利用できるか確認',
          headline: ['施設の状況と、', '要対応を確認する。'],
          caption: '施設の状況と、要対応の項目を確認します。',
          image: phone('/images/demos/gym-facility/detail-01.jpg'),
          alt: '施設の状況と要対応の項目を確認。',
        },
        {
          label: '設備の記録を開く',
          headline: ['場所・設備ごとの、', '履歴を確認する。'],
          caption: '場所・設備ごとの点検や対応の履歴を確認します。',
          image: phone('/images/demos/gym-facility/detail-02.jpg'),
          alt: '場所・設備一覧から記録を開く。',
        },
        {
          label: '画像で対応を記録',
          headline: ['画像を見て、', '対応の要否を記録する。'],
          caption: '画像を見て、対応が必要か／問題なしかをデモ内で記録します。',
          image: phone('/images/demos/gym-facility/detail-03.jpg'),
          alt: '対応が必要か、問題なしかを選ぶ。',
        },
      ],
      ctaSubtext: '登録不要・架空施設の点検データで今すぐ体験',
      tipTitle: '体験のポイント',
      tipLead: '表や紙メモから施設の状態を探す作業を、状況一覧と画像判断の記録に置き換える流れを試せます。',
      tipNote: '※削減できる時間は業務や使い方によって異なります。まずはサンプルでお試しください。',
      guideToggleLabel: '詳しい操作手順を見る',
      guideHeading: 'デモの操作手順（所要時間：約2分）',
      guideSteps: [
        {
          title: '利用できるか確認',
          body: 'トップ画面で施設の利用可否と、要対応の項目を確認します。',
        },
        {
          title: '設備の記録を開く',
          body: '場所・設備一覧から対象を選び、過去の点検や対応の履歴を開きます。',
        },
        {
          title: '画像で対応を記録',
          body: '現場の画像を見て対応が必要か問題なしかを記録します（タブ内のみで送信や本番保管は行いません）。',
        },
      ],
      changeEyebrow: 'このデモでできること',
      changeTitle: ['利用状況の確認から設備履歴・画像判定まで、', '実際の流れをサンプルで体験。'],
      backgroundTitle: 'こんな業務で使えます',
      backgroundAudience: '指定管理者・施設担当・設備点検スタッフの方へ',
      backgroundAudienceChips: ['指定管理者', '施設担当', '設備点検', '自治体'],
      audienceImage: { ...consoleImage('/images/demos/gym-facility/detail-overview.jpg'), alt: '体育館の設備の状況を平面図で確認する画面' },
      backgroundProblems: [
        '施設の利用可否や要対応の情報が、表や紙の点検簿に散らばっている。',
        '設備ごとの過去の修繕や点検履歴を探すのに、別ファイルを開く手間がかかる。',
        '現場写真を確認した後の「対応要否」の判断が、記録として残りにくい。',
      ],
      backgroundApproach: '利用状況の確認、設備履歴の閲覧、画像による対応要否の記録を一連で試せます。',
      changeNote: '画像の判定結果はこのタブ内のみで、送信や本番保管は行いません。',
      detailsEyebrow: '詳しい操作方法',
      detailsTitle: 'デモの操作手順',
      detailsLead: '利用状況の確認から設備記録、画像判定まで順番に試せます。',
      details: [],
      closingEyebrow: '自社で使う場合を考える',
      closingTitleLines: ['架空の施設データで、', '状況確認から画像判定まで。'],
      closingBodyLines: ['日々の施設点検と比べながら操作してみてください。'],
      closingDetailTitle: '自社で使うときに考えたいこと',
      closingDetailBody: '点検項目や修繕判断の基準を思い浮かべてみてください。',
      closingDetailLinkLabel: '施設管理のデモを開く',
      closingReflectionItems: [
        {
          title: '開館前に確認したい場所',
          body: '利用開始前に状態や安全を必ずチェックしている設備やエリアを思い浮かべてください。',
        },
        {
          title: '履歴を遡りたい設備',
          body: '不具合が繰り返されやすく、過去の修繕記録を見返すことが多い設備を思い浮かべてください。',
        },
        {
          title: '写真で判断を残したい箇所',
          body: '破損や汚れなど、現場の画像を見て対応要否を決めておきたいポイントを思い浮かべてください。',
        },
      ],
    },
  },
  'wholesale-quote': {
    eyebrow: '卸・受注',
    title: ['型番の問い合わせを確認し、返信の下書きを見直す。'],
    intro: ['在庫などの確認結果と、返信の下書きを見られます。', '在庫表と照らし合わせ、担当者が返信内容を決めます。'],
    cta: '問い合わせ対応のデモを開く',
    heroImage: consoleImage('/images/demos/wholesale-quote/detail-overview.jpg'),
    previewTitle: '問い合わせから、在庫と返信下書きまで',
    meta: [
      ['使う人', '営業・受注担当'],
      ['体験の流れ', '3ステップ'],
      ['人が確認する点', '在庫数と返信内容の確定'],
    ],
    steps: [
      {
        headline: '問い合わせを開く',
        subtitle: '確認結果と返信下書きが同じ画面に並びます。',
        image: phone('/images/demos/wholesale-quote/01.jpg'),
        alt: '届いた問い合わせを確認。',
      },
      {
        headline: '在庫表を照らし合わせる',
        subtitle: '該当行の数量を確認し、下書きの根拠を見ます。',
        image: phone('/images/demos/wholesale-quote/02.jpg'),
        alt: '在庫数を照らし合わせる。',
      },
      {
        headline: '返信内容を決める',
        subtitle: '下書きのまま返すか直すかを人が決めます。実送信はしません。',
        image: phone('/images/demos/wholesale-quote/03.jpg'),
        alt: 'デモでは実際に送信しません。',
      },
    ],
    changes: [
      ['問い合わせと在庫表が別の場所にある', '確認結果と返信下書きを同じ画面で見る'],
      ['在庫を探す・聞く作業が分かれる', '在庫表の該当行を開いて数量を確認する'],
      ['返す文面を一から書く', '下書きを見直して、担当者が返信内容を決める'],
    ],
    conditionSummary: [
      '架空の電材卸の問い合わせで、在庫確認と返信下書きの確認を試せます。APIキーは不要です。',
      '実際の返信や価格の自動確定、在庫引当は行いません。',
    ],
    conditionTitle: '利用条件・データを使う際の注意',
    conditions: [
      '架空の電材卸データを使います。APIキーは不要です。',
      '自動返信・価格の自動確定・在庫引当は行いません。返信内容は担当者が判断します。',
      '実際のメール送信や業務データのサーバーへの保存は行いません。',
    ],
    closingTitle: '実際に試してみる',
    closing: '架空の問い合わせで、在庫確認と返信下書きを試せます。',
    related: ['logistics-dispatch', 'internal-knowledge', 'approval-inspection'],
    appStoreView: {
      previews: [
        {
          label: '問い合わせを開く',
          headline: ['問い合わせと下書きを、', '同じ画面で確認する。'],
          caption: '確認結果と返信下書きが同じ画面に並びます。',
          image: phone('/images/demos/wholesale-quote/detail-01.jpg'),
          alt: '届いた問い合わせを確認。',
        },
        {
          label: '在庫表を照らし合わせる',
          headline: ['在庫表の該当行で、', '数量と根拠を見る。'],
          caption: '該当行の数量を確認し、下書きの根拠を見ます。',
          image: phone('/images/demos/wholesale-quote/detail-02.jpg'),
          alt: '在庫数を照らし合わせる。',
        },
        {
          label: '返信内容を決める',
          headline: ['下書きを見直して、', '返信内容を決める。'],
          caption: '下書きのまま返すか直すかを人が決めます。実送信はしません。',
          image: phone('/images/demos/wholesale-quote/detail-03.jpg'),
          alt: 'デモでは実際に送信しません。',
        },
      ],
      ctaSubtext: '登録不要・架空の電材卸データで今すぐ体験',
      tipTitle: '体験のポイント',
      tipLead: '型番の在庫を調べて文面を一から書く作業を、根拠の照合と下書きの確認に置き換える流れを試せます。',
      tipNote: '※削減できる時間は業務や使い方によって異なります。まずはサンプルでお試しください。',
      guideToggleLabel: '詳しい操作手順を見る',
      guideHeading: 'デモの操作手順（所要時間：約2分）',
      guideSteps: [
        {
          title: '問い合わせを開く',
          body: '届いた型番問い合わせを開き、確認結果と返信の下書きを並べて見ます。',
        },
        {
          title: '在庫表を照らし合わせる',
          body: '在庫表の該当行を開いて数量を確認し、下書きの根拠を照らし合わせます。',
        },
        {
          title: '返信内容を決める',
          body: '下書きのまま返すか文面を直すかを判断します（実際のメール送信やサーバー保存は行いません）。',
        },
      ],
      changeEyebrow: 'このデモでできること',
      changeTitle: ['型番問い合わせの確認から返信下書きの見直しまで、', '実際の流れをサンプルで体験。'],
      backgroundTitle: 'こんな業務で使えます',
      backgroundAudience: '営業担当・受注事務・在庫管理担当の方へ',
      backgroundAudienceChips: ['営業担当', '受注事務', '在庫管理', '卸売'],
      audienceImage: { ...consoleImage('/images/demos/wholesale-quote/detail-overview.jpg'), alt: '問い合わせ一覧と返信の下書きを並べて確認する画面' },
      backgroundProblems: [
        '型番や数量の問い合わせが届くたびに、別画面の在庫表を探し直す手間がかかる。',
        '在庫や納期の確認に時間がかかり、顧客への一次回答が遅れやすい。',
        '同じような構成の返信メールを、毎回一から書き起こしている。',
      ],
      backgroundApproach: '問い合わせ内容・在庫表の該当行・返信下書きを一つの流れで確認できます。',
      changeNote: '自動返信や価格確定は行わず、担当者が返信内容を判断します。',
      detailsEyebrow: '詳しい操作方法',
      detailsTitle: 'デモの操作手順',
      detailsLead: '問い合わせの確認から在庫照合、返信下書きの見直しまで順番に試せます。',
      details: [],
      closingEyebrow: '自社で使う場合を考える',
      closingTitleLines: ['架空の問い合わせで、', '在庫確認から返信下書きまで。'],
      closingBodyLines: ['日々の見積もり・在庫回答と比べながら操作してみてください。'],
      closingDetailTitle: '自社で使うときに考えたいこと',
      closingDetailBody: 'よく届く問い合わせや確認が必要な条件を思い浮かべてみてください。',
      closingDetailLinkLabel: '問い合わせ対応のデモを開く',
      closingReflectionItems: [
        {
          title: '毎日届く定番の問い合わせ',
          body: '型番の在庫有無や納期など、定型的に調べている問い合わせを思い浮かべてください。',
        },
        {
          title: '必ず裏付けを取りたい数値',
          body: '在庫数や引当状況など、返信前に表やシステムで確認したい項目を思い浮かべてください。',
        },
        {
          title: '担当者が調整したい表現',
          body: '得意先ごとの条件や代替品の提案など、人の目で仕上げたい文面を思い浮かべてください。',
        },
      ],
    },
  },
}
