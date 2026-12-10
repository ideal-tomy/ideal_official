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
const wide = (src: string): DemoIntroImage => ({ src, width: 1280, height: 720 })

const consoleImage = (src: string): DemoIntroImage => ({ src, width: 1280, height: 800 })

export const DEMO_INTRO_STORIES: Record<DemoIntroId, DemoIntroStory> = {
  shift: {
    eyebrow: '飲食店のシフト管理',
    title: ['希望を集めて、', 'シフト案をつくる。'],
    intro: ['スタッフの希望を受け取り、店長画面で割当案を確認。', '確定後に欠勤が出た場合の対応も試せます。'],
    cta: 'シフト管理デモを開く',
    heroImage: phone('/images/demos/shift/01.jpg'),
    previewTitle: '希望提出からシフトの確定まで',
    meta: [['対象', '店舗スタッフ・店長'], ['操作', 'スタッフ・店長の切り替え'], ['最終確認', '店長が行う']],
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
  },
  'field-dandori': {
    eyebrow: '電気工事の現場準備',
    title: ['電気工事に必要な', '段取りを確認する。'],
    intro: ['サンプル現場を選び、工事内容と作業日から必要な準備を確認。', '申請、人員、書類を作業日から逆算して見渡せます。'],
    cta: '現場ダンドリを開く',
    heroImage: consoleImage('/images/demos/field-dandori/02.jpg'),
    previewTitle: '現場の入力から申請・手配の確認まで',
    meta: [['対象', '電気工事の現場責任者・事務担当'], ['入力', '住所・工事種別・作業日'], ['確認するもの', '申請・人員・書類']],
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
  },
  'disaster-facilities': {
    eyebrow: '自治体の防災施設管理',
    title: ['日頃の点検記録から、', '避難所の開設条件を確認する。'],
    intro: ['平常時の点検期限と災害時の開設判定を切り替えて確認。', '現場画像と関連する点検記録を見ながら、判断の根拠を追えます。'],
    cta: '防災施設コンソールを開く',
    heroImage: consoleImage('/images/demos/disaster-facilities/01.jpg'),
    previewTitle: '点検記録から開設判断の根拠まで',
    meta: [['対象', '自治体の防災担当・施設管理担当'], ['シナリオ', '架空自治体に台風が接近'], ['操作', '平常時・災害時の切り替え']],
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
    title: ['社内規程に、', '聞いてみる。'],
    intro: ['知りたいことを質問すると、', '回答と必要な手続き、根拠となる規程を確認できます。'],
    cta: '規程への質問を試す',
    heroImage: { src: '/images/demos/internal-knowledge/top.png', width: 1200, height: 680 },
    previewTitle: '質問から、回答と根拠の確認まで',
    meta: [
      ['使う人', '社員・総務・人事'],
      ['体験する作業', '質問と回答確認'],
      ['回答の根拠', '該当する規程'],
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
  },
  'quality-incident': {
    eyebrow: '製造・品質',
    title: ['品質トラブルの原因と、', '是正内容を確認する。'],
    intro: ['不具合の発見から、原因の調査、是正・承認まで。', '架空の事例で、対応の手順を試せます。'],
    cta: '品質管理のデモを開く',
    heroImage: wide('/images/demos/quality-incident/top.png'),
    previewTitle: '発見から、原因候補と是正まで',
    meta: [
      ['使う人', '品質・製造'],
      ['体験する作業', '原因調査と是正'],
      ['最後の作業', '是正・承認'],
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
  },
  'logistics-dispatch': {
    eyebrow: '運送・配車',
    title: ['空で戻る車に、', '積める荷物がないか探す。'],
    intro: ['配車状況と帰り荷の候補を確認できます。', '積む荷物は担当者が決めます。'],
    cta: '配車のデモを開く',
    heroImage: wide('/images/demos/logistics-dispatch/top.png'),
    previewTitle: '今日の手配から、帰り荷の選定まで',
    meta: [
      ['使う人', '配車・運行管理'],
      ['体験する作業', '帰り荷の選定'],
      ['荷物の決定', '担当者が判断'],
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
  },
  'approval-inspection': {
    eyebrow: '製造・受入検査',
    title: ['図面と材料証明書を照合して、', '確認・承認まで。'],
    intro: ['照合結果と保留理由、承認記録を確認できます。', 'タブを切り替えて、各画面をご覧ください。'],
    cta: '受入検査の画面を見る',
    heroImage: wide('/images/demos/approval-inspection/top.png'),
    previewTitle: '照合から、保留理由と承認まで',
    meta: [
      ['使う人', '検査・品質'],
      ['見られる内容', '照合から基準改定'],
      ['形式', '画面紹介'],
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
  },
  'kaigo-handoff': {
    eyebrow: '介護・記録',
    title: ['申し送りから、', '日々の記録まで。'],
    intro: ['申し送り・面談・日報。', 'それぞれの記録をまとめ、内容を確認する操作を試せます。'],
    cta: '介護記録のデモを開く',
    heroImage: wide('/images/demos/kaigo-handoff/top.png'),
    previewTitle: '申し送りから、面談・日報まで',
    meta: [
      ['使う人', '介護職員'],
      ['記録の種類', '3種類'],
      ['内容の確認', '担当者が確認'],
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
  },
  'gym-facility': {
    eyebrow: '指定管理・施設',
    title: ['体育館の利用状況と、', '設備の記録を確認する。'],
    intro: ['施設の利用可否や、設備ごとの記録を確認できます。', '画像を見て、対応が必要か判断する操作も試せます。'],
    cta: '施設管理のデモを開く',
    heroImage: wide('/images/demos/gym-facility/top.png'),
    previewTitle: '利用状況から、設備記録と画像確認まで',
    meta: [
      ['使う人', '指定管理者・施設担当'],
      ['確認する内容', '施設・設備の状況'],
      ['対応の判断', '画像を見て確認'],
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
  },
  'wholesale-quote': {
    eyebrow: '卸・受注',
    title: ['型番の問い合わせを確認し、', '返信の下書きを見直す。'],
    intro: ['在庫などの確認結果と、返信の下書きを見られます。', '在庫表と照らし合わせ、担当者が返信内容を決めます。'],
    cta: '問い合わせ対応のデモを開く',
    heroImage: wide('/images/demos/wholesale-quote/top.png'),
    previewTitle: '問い合わせから、在庫と返信下書きまで',
    meta: [
      ['使う人', '営業・受注担当'],
      ['体験する作業', '在庫確認と返信'],
      ['返信内容', '担当者が確認'],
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
  },
}
