# デモ紹介ページの横展開

正本は `/demo/intro/construction-record` の実装と、このファイル。建設以外の `/demo/intro/[id]` は、同じ画面順・同じ部品・同じ書き方に揃える。見た目の部品は新しく作らず、`appStoreView` を足したページだけ建設と同じレイアウトになる。

対象は `data/demo-intro/stories.ts` の 11 件。建設は完成済み。残り 10 件をこの順で載せる。

1. internal-knowledge
2. quality-incident
3. logistics-dispatch
4. approval-inspection
5. kaigo-handoff
6. gym-facility
7. wholesale-quote
8. shift
9. field-dandori
10. disaster-facilities

`/demo/w/` の業務 LP は対象外。

## 画面が答えること

上から順に、読む人の疑問が一つずつ進む。

| 順 | 画面 | 答えること |
| --- | --- | --- |
| 1 | 冒頭 | 誰の、どの仕事か。短い名前と、デモで辿る範囲 |
| 2 | 基本情報 3 つ | 使う人、体験の流れ、人が最後に見る点 |
| 3 | 横並びの実画面 | その仕事が、画面上でどう進むか |
| 4 | このデモでできること | 体験の価値と、今すぐ開く入口、操作の中身 |
| 5 | こんな業務で使えます | 今の困りごと 3 つと、自社に置き換えて考える 3 つ。右は成果の画面と役割 |

建設ページでは、これより下に「関連するデモ」「詳しく見る」「自社で使う場合を考える」の独立セクションは出さない。

## 画面と原稿の対応

`story.appStoreView` があるときだけ、このレイアウトになる。判定は `guideSteps` か `tipTitle` があること。横展開するページは両方入れる。

### 1. 冒頭

| 表示 | 原稿 |
| --- | --- |
| アイブロウ | `story.eyebrow` |
| h1 | `story.title`（行の配列。建設は 1 行「現場写真から、報告書まで。」） |
| 導入 | `story.intro`（2 行。何をして、どこまで確認できるか） |
| ピル型 CTA | `story.cta`。建設は「写真整理のデモを開く」のまま変えない |
| 3 項目 | `story.meta`。ラベルは「使う人」「体験の流れ」「人が確認する点」に寄せる |

アイコンは全ページ共通のカメラ。業種ごとのアイコンは今回の横展開では変えない。

### 2. 実画面 3 枚

| 表示 | 原稿 |
| --- | --- |
| h2 | `story.previewTitle`。仕事の変化を短く言う。建設は「『聞く』と『探す』を無くす」 |
| カード | `appStoreView.previews` の画像と alt だけ。カード内の番号・見出し・説明は出さない |

画像は縦画面。スマホは横スクロール、1024px 以上は 3 列。`steps` の画像を `previews` に写してよい。`headline` と `caption` は型として残すが、画面には出ない。

### 3. このデモでできること

| 表示 | 原稿 | 書き方 |
| --- | --- | --- |
| 青の小見出し | `changeEyebrow` | 固定で「このデモでできること」 |
| h2 | `changeTitle` | 2 行。1 行目は範囲、2 行目は「サンプルで体験」 |
| 黄ボックスのラベル | `tipTitle` | 固定で「体験のポイント」 |
| 黄ボックスの本文 | `tipLead` | Before の作業を、確認と仕上げに置き換える、という 1 文 |
| 注釈 | `tipNote` | 削減時間の断定を避け、「業務や使い方によって異なる。まずはサンプル」 |
| 主 CTA | `story.cta` と `ctaSubtext` | 副文は「登録不要」と、何のサンプルで試せるか |
| 操作手順 | `guideSteps` を 3 件 | 各 title は画面の段階名。body はデモ内のボタン名をそのまま書く |
| 手順の見出し | `guideHeading` | 「デモの操作手順（所要時間：約2分）」 |

PC（768px 以上）では手順を最初から開く。ボタンは出さない。スマホだけ「詳しい操作手順を見る」で開閉する。

### 4. こんな業務で使えます

左が文章、右が画面と役割。1024px 未満は上から順に、左の文章、右の画像、役割、黒い CTA。

| 表示 | 原稿 | 件数と書き方 |
| --- | --- | --- |
| h2 | `backgroundTitle` | 固定で「こんな業務で使えます」。プレビューの h2 と同じ見た目 |
| チェック 1〜3 | `backgroundProblems` | 今の仕事で残っている負担。各 1 文 |
| チェック 4〜6 | `closingReflectionItems` | タイトルは考える観点。本文は「思い浮かべてください」で終える 1 文 |
| 右の画像 | `audienceImage` | 広い 1 枚。未指定なら画像は出さない |
| 黄ピル | `backgroundAudienceChips` | 4 つまで。各 2〜6 字。長い役職名は短くする |
| 黒ピル CTA | `story.cta` | 冒頭と同じ文言 |

建設の 4〜6 は「毎回書いている項目」「聞き直しが多い項目」「提出前に確認したい項目」。他デモも、その仕事で人が思い出す 3 観点にする。建設の文言をコピーしない。

## 書いてよいこと、書かないこと

- ボタン名は公開デモの画面に出ている文字だけ使う。
- 削減率や時間の数字は書かない。注釈は建設の `tipNote` の言い方に揃える。
- 読点のたびに改行しない。見出しで行を分けるときだけ、行の配列にする。本文は 1 文のまま枠の幅で折り返す。
- CTA はページ内で同じ文言にする。建設の「写真整理のデモを開く」は他ページに流用しない。
- 「提出」「通知」「催促」があるデモは、実送信やサーバー保存をしないことを、操作手順か注釈のどこか 1 箇所で書く。

## 画面に出ない原稿

型には残っているが、建設の完成画面では描画しない。横展開でも埋めれば型は満たせる。文章の正本にはしない。

- `capabilitySteps`
- `backgroundApproach`、`changeNote`、`backgroundAudience`（チップがあるとき）
- `details` 一式
- `closingEyebrow`、`closingTitleLines`、`closingBodyLines`、`closingDetail*`
- `story.changes`、`conditions`、`related`、`heroImage`

既存の `steps`、`changes`、`conditions` は、上の表示欄を書くときの材料にする。

## 横展開の前にコード側で済んでいること

- `audienceImage` を `appStoreView` に追加済み。建設は `public/images/cases/cases-hero-visual04.png`。他ページに建設の画像は出ない。
- レイアウトの分岐は `DemoIntroPage` の `story.appStoreView`。部品は `DemoIntroCapabilityBlock` と `DemoIntroAudienceBand`。

各デモでまだ必要なもの。

- 縦の実画面 3 枚。無い場合は、そのデモの既存スクリーンショットから 3 枚を選び、`previews` に入れる。カードの中に説明文は足さない。
- 右側の広い 1 枚。無い場合は `audienceImage` を空にし、画像なしでピルと CTA だけ出す。建設の画像で代用しない。

## デモごとの材料

既存の h1、CTA、プレビュー見出し、3 段階の subtitle を土台にする。チップと困りごとは、そのデモの仕事から新しく書く。

| id | 既存 h1 | 既存 CTA | プレビュー見出しの種 |
| --- | --- | --- | --- |
| internal-knowledge | 社内規程に、聞いてみる。 | 規程への質問を試す | 質問から、回答と根拠の確認まで |
| quality-incident | 品質トラブルの原因と、是正内容を確認する。 | 品質管理のデモを開く | 発見から、原因候補と是正まで |
| logistics-dispatch | 空で戻る車に、積める荷物がないか探す。 | 配車のデモを開く | 今日の手配から、帰り荷の選定まで |
| approval-inspection | 図面と材料証明書を照合して、確認・承認まで。 | 受入検査の画面を見る | 照合から、保留理由と承認まで |
| kaigo-handoff | 申し送りから、日々の記録まで。 | 介護記録のデモを開く | 申し送りから、面談・日報まで |
| gym-facility | 体育館の利用状況と、設備の記録を確認する。 | 施設管理のデモを開く | 利用状況から、設備記録と画像確認まで |
| wholesale-quote | 型番の問い合わせを確認し、返信の下書きを見直す。 | 問い合わせ対応のデモを開く | 問い合わせから、在庫と返信下書きまで |
| shift | 希望を集めて、シフト案をつくる。 | シフト管理デモを開く | 希望提出からシフトの確定まで |
| field-dandori | 電気工事に必要な段取りを確認する。 | 現場ダンドリを開く | 現場の入力から申請・手配の確認まで |
| disaster-facilities | 日頃の点検記録から、避難所の開設条件を確認する。 | 防災施設コンソールを開く | 点検記録から開設判断の根拠まで |

## 1 件を書くときの欄

この順で `appStoreView` を足す。建設のオブジェクトを複製し、仕事の中身だけ差し替える。

- `previews`: 3 枚。`label` は段階名、`alt` は画面の名前。画像パスは既存の `steps` から。
- `changeEyebrow`: このデモでできること
- `changeTitle`: 2 行
- `tipTitle`: 体験のポイント
- `tipLead`: 1 文
- `tipNote`: 建設と同じ趣旨。数字は入れない
- `ctaSubtext`: 登録不要と、そのデモのサンプル名
- `guideHeading`: デモの操作手順（所要時間：約2分）
- `guideToggleLabel`: 詳しい操作手順を見る
- `guideSteps`: 3 件。title は `previews.label` と揃える。body はボタン名入りの 1 文
- `backgroundTitle`: こんな業務で使えます
- `backgroundProblems`: 3 文
- `closingReflectionItems`: 3 件。title は短い観点、body は 1 文
- `backgroundAudienceChips`: 4 つ以内
- `audienceImage`: 広い 1 枚があるときだけ
- 型を満たすため、`backgroundApproach`、`changeNote`、`details`、`closing*` は既存の `changes` と `conditions` から短く埋める。画面には出ない

`story` 側は、h1 が 2 行なら 1 行にまとめ、`intro` は 2 行、`meta` は 3 項目、`previewTitle` は変化を言う短い見出しに直してよい。CTA の文字列は変えない。

## 完了の見方

各 URL で、次が建設と同じ並びになっていること。

- 冒頭、実画面 3 枚、このデモでできること、こんな業務で使えます
- PC では操作手順が最初から開いている
- スマホに「詳しく見る」が無い
- 読点ごとに強制改行していない
- そのデモの CTA 文言が、冒頭・青ボタン・黒ボタンで一致している
- 建設以外に `cases-hero-visual04.png` が出ていない
