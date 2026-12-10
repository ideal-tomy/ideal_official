# トップ「開発ごとの進め方」— 方法イラスト用 画像生成プロンプト

トップの横スクロールカードでは **段タイトル・例・業務箇条書き** のみを表示し、  
`sideTitle`（例：手順を図にする）で示す **進め方（方法）** は、カード下部の小さなインフォグラフィックで補う想定です。

正本の文言は `data/services/hub.ts` の `servicesLpExamples.tabs[].steps[]`（`sideTitle` / `sideText` / `result`）。

## 共通仕様

| 項目 | 推奨 |
|------|------|
| 用途 | 進め方カード内フッター（横長バンド、高さおおよそ 120〜160px 相当） |
| 比率 | **3:1** または **16:5**（横長） |
| 解像度 | 1200×400px 以上（@2x 想定なら 2400×800px） |
| 背景 | 白またはごく薄いグレー（`#F4F5F7`）。サイトのウィンドウ枠内にのる |
| スタイル | フラットベクター、細い線、企業向けSaaS。`public/images/services/01.png`〜`03.png` と同系の青（`#2563EB` / ネイビー）＋アクセントオレンジは **`hit` 強調用のみ** 控えめ |
| 文字 | **画像内に日本語テキストを入れない**（UI側でキャプションを載せる） |
| 人物 | 顔の詳細は避け、シルエットまたはアイコンのみ |
| NG | 写真風リアル、3Dグロス、過剰な装飾、業種固定の社名・ロゴ |

### 共通ネガティブプロンプト（英語モデル向け）

```
photorealistic, 3d render, glossy, text, letters, watermark, logo, cluttered,
dark background, neon, gradient mesh, stock photo people faces, construction site only,
anime, chibi, hand-drawn sketch noise
```

### 推奨ファイル名（配置例）

`public/images/services/method/{tabId}-{stepIndex}-{slug}.png`

| tabId | 段 | sideTitle（slug 例） |
|-------|-----|----------------------|
| web | 1 | `web-1-structure-map` |
| web | 2 | `web-2-prototype` |
| web | 3 | `web-3-improve-log` |
| app | 1 | `app-1-flow-diagram` |
| app | 2 | `app-2-field-input` |
| app | 3 | `app-3-onboarding` |
| ai | 1 | `ai-1-demo-chat` |
| ai | 2 | `ai-2-scope-rules` |
| ai | 3 | `ai-3-add-docs` |

---

## Webサイト・LP

### 1. 構成を一枚にする（`sideTitle`）

**伝えたいこと**  
ページの順番と、各ページで伝える内容を一枚の構成図にまとめ、問い合わせまでの流れを先に合意する。

**プロンプト（日本語・生成AI用）**

```
横長のフラットイラスト。中央に1枚の大きな横長ドキュメントまたはサイトマップ板。
左から右へ、4つの小さなページカードが矢印でつながっている（ファネル構造）。
1枚目はシンプルなヒーロー枠、2枚目は3カラムのサービス枠、3枚目は料金・実績枠、
4枚目は問い合わせフォーム枠。各カードはワイヤーフレーム風のグレー枠と青いアクセントラインのみ。
右端にチェックマーク付きの丸印で「合意」を示唆。背景は白。
企業向けWeb制作の説明図。テキスト・文字は一切描かない。
```

**英語プロンプト（DALL·E / Midjourney / SD 向け）**

```
Wide horizontal flat vector infographic, one-page website sitemap on a board,
four wireframe page cards connected left to right with arrows,
hero block, three-column features, pricing or case study block, contact form block,
minimal corporate blue #2563EB and light gray lines on white background,
checkmark badge suggesting approval, no text no letters, clean B2B SaaS explainer style
```

**sideText / result の視覚要素**  
矢印の流れ＝順番の合意。チェック＝社内合意後にデザインへ。

---

### 2. 動く試作で確かめる（`sideTitle`）

**伝えたいこと**  
静止画ではなくブラウザで動く試作を触り、スマホ・PCとフォーム動作を公開前に確認する。

**プロンプト（日本語）**

```
横長フラットイラスト。手前にノートPCのブラウザ枠、右奥に少し小さくスマートフォン枠。
両方の画面には同じLPのワイヤーが表示され、中央付近のボタンが青くハイライト。
カーソルまたはタップ指のシルエットがボタンに向かっている。
PCとスマホの間に双方向の薄い矢印。背景白。文字なし。
```

**英語プロンプト**

```
Horizontal flat vector, laptop browser and smaller smartphone side by side,
same landing wireframe on both screens, highlighted CTA button in corporate blue,
cursor or finger silhouette interacting, subtle sync arrows between devices,
white background, no typography, B2B web prototype testing concept
```

---

### 3. 直した理由を残す（`sideTitle`）

**伝えたいこと**  
公開後の数字と離脱箇所を見て改善し、変更理由を記録して次の更新に活かす。

**プロンプト（日本語）**

```
横長フラットイラスト。左にシンプルな折れ線グラフと棒グラフ（上昇・下降は抽象）。
中央でフォーム画面のワイヤーの1フィールドがオレンジで強調され、
右にメモ帳または changelog リスト板にピン留めされた3行の横線（記録のメタファー）。
改善サイクルを示す円矢印は小さく1つだけ。白背景、文字なし。
```

**英語プロンプト**

```
Wide flat vector analytics and improvement loop,
simple line and bar charts on left, wireframe form with one highlighted field in soft orange,
changelog clipboard with three lines on right, small circular refresh arrow,
white background, no text, corporate blue primary colors
```

---

## アプリ開発

### 4. 手順を図にする（`sideTitle`）※代表例

**伝えたいこと**  
電話→紙→Excel→LINE のように散らばった手順を可視化し、書き写し・待ちがどこで起きているかを見える化。同じ内容を3か所に書いていることが分かる。

**プロンプト（日本語・詳細）**

```
横長のビジネス向けインフォグラフィック、フラットベクター、白背景。

【左から右への流れ】
1) 電話と紙のメモ帳アイコン
2) 曲がった矢印（書き写しを示す二重線の小さなループ付き）
3) Excel表のようなグリッドウィンドウ
4) 曲がった矢印（待ち時間を示す時計の小さなアイコンを矢印上に）
5) チャット吹き出しアイコン（担当者へ送るイメージ、ロゴは一般化）
6) 最後に、これらがすべて点線で下の「1枚の画面」に収束する

【下部】
大きな横長の業務アプリ画面ワイヤー1枚（受付フォーム＋一覧の2ペイン）。
上の5要素から点線矢印がこの1画面に集約される「before → after」の構成。

色は青 #2563EB とグレー、待ち・重複箇所のみ薄いオレンジで1点強調。
日本語・英語の文字は一切入れない。顔は描かない。
説明用の図解として読みやすく、余白多め。
```

**英語プロンプト**

```
Wide horizontal flat B2B infographic, white background,
workflow visualization: phone and paper note, arrow with copy-loop motif,
spreadsheet grid window, arrow with small clock for waiting,
generic chat bubble, all converging with dashed lines into one wide app wireframe below
(dual pane: intake form and list view),
corporate blue and gray, one soft orange accent on duplicate/wait step,
no text no logos, clean margins, process diagram before consolidation
```

**構図メモ（実装時の alt 文案）**  
「バラバラな記録が、一つの業務画面にまとまる手順の図」

---

### 5. 現場で入力してみる（`sideTitle`）

**伝えたいこと**  
試作に実際の受付業務を入力してもらい、入力しにくい項目を本番前に直す。

**プロンプト（日本語）**

```
横長フラットイラスト。中央にタブレットまたはPCの入力フォームワイヤー。
フォームの1項目がオレンジ枠でハイライト（直す箇所）。
左にシンプルな人物シルエット（オペレーター）、右に吹き出しでチェックリストアイコン。
試作画面への入力を示す指またはカーソル。白背景、文字なし。
```

**英語プロンプト**

```
Horizontal flat vector, operator silhouette entering data on tablet form wireframe,
one form field highlighted in soft orange for revision,
checklist icon in speech bubble, corporate blue UI chrome, white background, no text
```

---

### 6. 使い始めを支える（`sideTitle`）

**伝えたいこと**  
手順書・説明会・質問窓口で使い始めを支え、不具合と改善候補を記録する。

**プロンプト（日本語）**

```
横長フラットイラスト。左に開いたマニュアル（横線のみ）と複数人のシルエットが集まるミーティング。
中央にヘッドセット付きサポート窓口アイコン（人物はシルエット）。
右にチケット一覧のようなリスト板と上向き矢印（改善候補）。
穏やかな青とグレー、白背景、文字なし。
```

**英語プロンプト**

```
Wide flat vector onboarding support scene,
open manual document, small group silhouette, headset support desk icon,
ticket list board with upward arrow for improvements,
corporate blue gray palette, white background, no typography
```

---

## AI開発

### 7. デモで試す（`sideTitle`）

**伝えたいこと**  
自社資料を入れる前に、サンプルで答え方・操作感を触って確かめる。合わなければここで止められる。

**プロンプト（日本語）**

```
横長フラットイラスト。左に「サンプル」とは書かず、汎用の規程ドキュメント束アイコン（青いリボン）。
中央にチャットUIワイヤー：質問吹き出しと、答え＋条文ハイライト付きの返答枠（文字は横線のみ）。
右に大きな再生／触るボタンのメタファ（三角形アイコン）。
費用をかける前の検証感を、盾または停止サインは使わず、軽い虫眼鏡アイコンで示す。白背景。
```

**英語プロンプト**

```
Horizontal flat vector AI demo concept,
stack of policy documents, chat UI wireframe with answer block and citation highlight bars,
play or try button metaphor, small magnifying glass for validation,
corporate blue, white background, no readable text
```

---

### 8. 答え方を決める（`sideTitle`）

**伝えたいこと**  
読む資料・答える範囲・答えない範囲・見つからないときのエスカレーションを決める。

**プロンプト（日本語）**

```
横長フラットイラスト。中央に円形のハブ（AIの抽象アイコン：点と線のネットワーク）。
左から3種のドキュメントアイコンが入る矢印。
右へ3つの出口：チェック付きOKカード、禁止マーク付きのグレーカード、人型シルエットへつなぐ矢印。
範囲設定・ガードレールの図。青・グレー・禁止は赤ではなくグレーアウト。文字なし。
```

**英語プロンプト**

```
Wide flat vector AI guardrails diagram,
central hub with dot network icon, documents flowing in from left,
three outputs: approved check card, grayed blocked card, escalate arrow to human silhouette,
corporate blue and gray, no text, enterprise compliance tone
```

---

### 9. 資料を足す（`sideTitle`）

**伝えたいこと**  
答えられなかった質問から足りない資料を特定し、追加理由を記録して次回に活かす。

**プロンプト（日本語）**

```
横長フラットイラスト。左にチャットログ板で1行だけオレンジの？マーク（答えられなかった質問）。
中央でその行からドキュメントアイコンへ矢印。右にフォルダに新しいファイルが追加される図と、
changelog に1行追加される板。ループの小さな矢印は1つ。資料更新の改善サイクル。白背景、文字なし。
```

**英語プロンプト**

```
Horizontal flat vector knowledge update loop,
chat log with one highlighted question mark row,
arrow to new document sliding into folder, changelog board with new entry line,
small cycle arrow, soft orange accent, corporate blue, white background, no text
```

---

## 実装メモ（画像できたあと）

1. `hub.ts` の各 `steps[]` に任意フィールド `methodImage?: string` を追加する。  
2. `ServicesLpExamples.tsx` の各 `article` 末尾で `methodImage` があれば `<Image>` を小さな横長で表示。  
3. `alt` は `sideTitle` と `result.title` を短く結合（例：`手順を図にする：バラバラな記録を一枚の画面にまとめる`）。

現時点ではトップはテキストのみ表示。本ドキュメントの画像は **方法説明用のアセット待ち** として扱う。