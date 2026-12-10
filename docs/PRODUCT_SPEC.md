# ideal 公式サイト 現在仕様

更新日: 2026-11-22

## この文書の役割

この文書は、現在のサイト構成を把握するための最小仕様である。
表示内容、URL、リダイレクト、利用可能なデモが実装と異なる場合は、実装コードと設定を正本とする。

## サイトの目的

idealのWebサイト・LP、業務ツール、AI開発を紹介し、動くデモや記事を通じて相談と製作依頼につなげる。

## 公開導線

共通ヘッダーの主な導線は次のとおり。

- `/` — 相談・設計、Webサイト・LP、AI、アプリ開発。進め方と効果の試算を含む。旧 `/services` はトップへ転送する。
- `/demos` — 「触って試せるシステム開発」の一覧。
- `/lab` — 研究・実験領域
- `/contact` — 問い合わせ

ヘッダーとフッターの表示内容は、それぞれ
`components/layout/FabDrawerNav.tsx` と `components/layout/Footer.tsx` を正本とする。

## コンテンツ

### デモ

- デモ一覧の10件と掲載順は `data/demo-first/demos-page.ts` を正本とする。PCの右目次とスマホの折りたたみ目次から、各デモのアンカーへ移動できる。旧 `/#demos` は `/demos` へ移る。
- 各カードから紹介ページまたは業務別デモLPを開き、外部デモを試せる。`/demo/intro/[id]` の登録は `data/demo-intro/demos.ts`、原稿は `data/demo-intro/stories.ts` を正本とする。一覧掲載デモの紹介ページ・LPからは対応カードへ戻れる。
- デモLPの登録内容は `data/demo-lp/index.ts` と各設定ファイルを正本とする。
- `/demo/w/[slug]` は業務・業種別のデモLPを表示する。
- `/demo/[slug]` は能力別のデモLPを表示する。
- `/ai-capability-gallery/[slug]` は能力デモの体験ページとして残っている。
- 外部デモのURLは `data/demo-first/portfolio.ts` など、実際に参照しているコードを正本とする。

### 記事

- 業界記事は `/articles/[slug]` で公開する。
- 悩み別の記事は `/articles/t/[slug]` で公開する。
- 記事の一覧・メタデータは `data/articles/index.ts` を正本とする。
- 公開本文は `content/articles/` 内のHTMLを正本とする。
- `docs/` 内の下書きやMarkdownは公開本文の正本にしない。

### サービスとLAB

- サービスの表示内容は `app/page.tsx`、`components/services/`、`data/services/`を正本とする。
- トップはサービス LP の並び（できること、相談から運用保守までの5ステップ、開発ごとの進め方、効果の試算、相談）で、効果の試算はページ内の時間と費用の計算です。
- `/how-we-work` は依頼を検討する方向けに、悩み、契約ステップの詳細、規模別の進め方、金額・効果試算を掲載する。PCの右側ナビと、スマホの右端「契約の流れ」ボタンから5つのステップに移動できる。
- LABの表示内容は `app/lab/`、`components/lab/`、`data/lab/`を正本とする。
- `/lab` は思想を読む1ページです。節は `#vision` から `#declaration` までで、末尾から計器へ進みます。
- 計器は `/research/poc-instrument` の1ページです。旧詳細URL（`environment` `xi-instrument` `fork` `loop` `zkp` `gaps`）はそのページの該当箇所へ移ります。
- 旧 `/philosophy`、`/lab/blockchain`、`/lab/insights` は `/lab` へ、旧 `/research` は計器へ、旧 `/lab/metaverse` と `/services/metaverse` は `/lab` へ移ります。
- Blockchain と DAO は主力サービスと分け、LABの思想と、別ページの計器として扱います。

## URLとリダイレクト

URLの書き換えとリダイレクトは `next.config.ts` を唯一の正本とする。

現在の主要な統合先は次のとおり。

- `/flow`、`/cases`、`/estimate`、`/ai-capability-gallery` → `/`
- 旧サービス詳細URL → トップ内の対応セクション、または `/lab` の該当箇所
- 旧LABの下層URL → `/lab` の該当箇所
- 一部の旧業種事例URL → 対応する `/demo/w/[slug]`

リダイレクト一覧を別のMarkdownへ複製しない。

## 問い合わせ・外部連携

- 問い合わせ画面は `/contact`、送信先は `/api/contact`。
- 送信は Turnstile の検証、共有ストレージのレート制限、ハニーポット、不自然な入力の検知を通過した場合だけ Webhook へ転送する。
- `CONTACT_WEBHOOK_URL` が未設定の場合、問い合わせ送信を成功扱いにしない。
- サイト案内コンシェルジュの自由入力は、登録済みの公式サイト情報と照合して短い回答と根拠ページを返す。根拠を確認できない質問にはその旨だけを返し、自由入力を外部AIへ送信しない。
- 自動見積もりは `NEXT_PUBLIC_ROI_SIMULATOR_URL` を利用する。
- 環境変数の名称と挙動は `.env.example` と実装コードを正本とする。
- 秘密情報をクライアントコード、文書、リポジトリへ記載しない。

## 実装上の基準

- Next.js App Router、React、TypeScript、Tailwind CSSを使用する。
- 共通デザイン値は `lib/design-tokens.ts` と既存のCSS変数を優先する。
- 新しい画面は既存のレイアウト、レスポンシブ対応、アクセシビリティの実装に合わせる。
- 実装を変更した場合、必要に応じてこの文書も更新する。ただしコードや設定の値を全文複製しない。

## 正本ではないもの

整理が完了するまで、`docs/PRODUCT_SPEC.md`以外の`docs/`内の文書は参考資料として扱う。
過去の計画、監査、コピー案、作業記録、`archive/`、`export/`を新しい実装判断の根拠にしない。
