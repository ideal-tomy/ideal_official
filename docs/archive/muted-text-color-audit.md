# 薄いグレー文字色 — 調査メモ（ideal_official）

調査日: 2025-12-10  
対象: `sites/ideal_official/` 配下の公開 UI

「薄いグレー」の判定は、補助テキスト・ラベル・メタ情報・プレースホルダ向けに使われている色を対象とした（白文字上の `text-white/80` やダーク帯上の `#b9cdff` など、**意図した on-dark 配色**は別枠）。

---

## 結論（原因の整理）

| 経路 | 役割 | ライト時の実効色の例 |
|------|------|----------------------|
| **`app/globals.css` の CSS 変数** | サイト全体の正本に近い | `#6b7280`, `#8a94a6`, `#94a3b8` |
| **`.svc-lp` スコープの `--s-mute`** | トップ／サービス LP 専用（グローバル変数と**別定義**） | `#6b7280` 固定 |
| **コンポーネントの Tailwind** | `text-[var(--site-fg-muted)]` 等で変数を参照 | 変数に追従 |
| **`lib/content-typography.ts`** | リード・本文の** Tailwind 固定色** | `slate-500` / `slate-600` / `slate-700` |
| **ハードコード hex** | 変数を迂回 | `#6b7280`, `#374863`, `#3e475e` など |
| **不透明度** | ミュート変数ではなく本文色を薄く | `text-[var(--site-fg)]/70` 〜 `/90` |
| **デモ LP** | ページ内 `--lp-ink` ＋ `slate-500` / `/55` | ブランドごとにページ注入 |

**多くのページ**では `globals.css` の `--site-fg-muted`（とそれを参照する Tailwind）が効いている。  
**サービス LP（`.svc-lp`）** では同じ見た目でも **`--s-mute` が別変数**のため、将来グローバルだけ変えても LP だけ残る。  
**哲学・記事・ケース・サービスハブ**などはコンポーネント側のクラスが主因。  
**デモファーストのカードモック**は `#6b7280` を直書きしている。

---

## 1. グローバル CSS（`app/globals.css`）

### 1.1 サイト共通トークン（`:root` / `html.light` / `html.dark`）

| 変数 | ライト | ダーク | 主な用途 |
|------|--------|--------|----------|
| `--site-fg-muted` | `#6b7280` | `#a39e97` | 最多。Tailwind `text-[var(--site-fg-muted)]` の正本 |
| `--df-text-muted` | `#8a94a6` | `#a39e97` | `.demo-first` 配下、デモファースト各セクション |
| `--service-band-muted` | `#94a3b8` | `#a39e97` | サービス見出しの暗い帯上（`ServiceSectionHeader`） |
| `--df-marquee-label` | `#6b7280` / ダーク `#a39e97` | マーキー帯ラベル |
| `--mock-muted` | `var(--site-fg-muted)` | WhatWeBuild ミニモック |
| `--color-brand-muted` | `#7fb2e8` / ダーク `#a39e97` | **ブランド装飾色**（本文グレーとは別用途） |

`body` / `html` のデフォルト本文色は `--site-fg` / `--df-text` で、**薄グレーは基本「明示した要素だけ」**。

### 1.2 サービス LP ブロック（`.svc-lp { --s-mute: #6b7280; }`）

グローバル `--site-fg-muted` と**同値だが別変数**。以下のセレクタが `color: var(--s-mute)` または同系の hex を使用。

| セレクタ（抜粋） | 内容 |
|------------------|------|
| `.svc-lp .home-hub-pillar__body` | ハブ柱の説明文 |
| `.svc-lp .home-hub-card__lead` | ハブカードのリード |
| `.svc-win__ttl` | 5ステップ等「画面の例」の小見出し |
| `.svc-row > span` | ステップ行の左ラベル列 |
| `.svc-mini-row em` | about カード内ミニモックの補助 |
| `.svc-tab small` | 開発種別タブの上段（Webサイト・LP 等） |
| `.svc-doc-title` / `.svc-doc-row span` | 旧「画面の例」表（CSS 残存） |
| `.svc-story-side p` / `.svc-result p` | 色 `#3e475e`（やや濃いスレート） |
| `.svc-source` | 注記 |
| `.svc-calc-bar span` / `.svc-calc-hint` / `.svc-calc-note` / `.svc-calc-hours small` / `.svc-calc-metrics span` / `.svc-calc-legend` | ROI 試算 UI（`#6b7280` 直書き複数） |
| `.svc-small` | フォーム下の小注記 |

`.svc-eyebrow` は **ブランド青**（`.svc-d` 上は `#a9c6f2`）。薄グレーではない。

### 1.3 How-we-work（`.hww-page`）

| セレクタ | 色 |
|----------|-----|
| `.hww-ask p`, `.hww-detail__body` | `#374863` |
| `.hww-flow-panel-scroll small` | `#43516a` |

`--site-fg-muted` は使っておらず、**ページ専用の固定 hex**。

---

## 2. 共有 TS（変数・Tailwind 文字列）

### `lib/design-tokens.ts`

- `colors.text.muted` → `text-[var(--site-fg-muted)]`
- `colors.text.disabled` → `text-[var(--site-fg-muted)]/70`
- `typography.caption` → サイズ＋ `text-[var(--site-fg-muted)]`

利用例: `app/contact/page.tsx`, `components/ui/Modal.tsx`, `components/concierge/*`, `components/sections/CallToAction.tsx` など。

### `lib/content-typography.ts`（**グローバル変数未使用**）

| 定数 | クラス |
|------|--------|
| `contentHeroBody` | `text-slate-600` |
| `contentLead` / `contentLeadBare` | `text-slate-700` |
| `contentBody` | `text-slate-600` |
| `contentBodyMuted` / `contentNote` | `text-slate-500` |

`components/demo-lp/lpTypography.ts` はここを再エクスポートし、さらに `lpCompareCommon = 'text-slate-500'`。  
`DemoFirstLab` / `DemoFirstIndustryService` などは **Tailwind slate** と `--df-text-muted` が混在。

---

## 3. コンポーネント側（グローバル CSS 以外）

### 3.1 `text-[var(--site-fg-muted)]` を直接指定（約 55 ファイル）

グローバルの `--site-fg-muted` に追従。領域ごとの代表:

| 領域 | 代表パス |
|------|----------|
| サービス・トップハブ | `components/services/**`, `app` 内サービス関連 |
| ケース・活用イメージ | `components/cases/**` |
| 哲学 | `components/philosophy/**` |
| 記事 | `app/articles/**`, `components/articles/**` |
| AI ギャラリー | `components/ai-capability-gallery/**`, `app/ai-capability-gallery/**` |
| フォーム | `components/forms/ContactForm.tsx`（プレースホルダ含む） |
| ナビ | `components/layout/MobileMenu.tsx`, `ServicesDropdown.tsx` |
| コンシェルジュ | `GuideConciergeFlow.tsx`, `ConciergeAiStep.tsx`（他は `design-tokens` 経由） |
| ラボ | `components/lab/**` |
| デモ紹介 | `components/demo-intro/DemoIntroPage.tsx` |

### 3.2 `text-[var(--df-text-muted)]`

`components/sections/demo-first/*`（`DemoFirstContact`, `DemoFirstLab`, `DemoFirstIndustryService`, `DemoFirstNews`, `ArticleTocDirectory`, `ReasonFlowDiagram`）、`HowWeWorkDetail.tsx`、`CapabilityCard.tsx` など。

### 3.3 Tailwind `slate-*` / `gray-*`（変数バイパス）

| パターン | 主な利用 |
|----------|----------|
| `text-slate-500` / `600` / `700` | `content-typography`, `CaseHero`, `DemoLp*`, AI デモ多数 |
| `text-slate-400` | `DemoLpFaq.tsx` |
| `text-gray-600` | `AiCapabilityDetailShell.tsx` |

### 3.4 不透明度で薄く（ミュート変数ではない）

`text-[var(--site-fg)]/70` 〜 `/90`、`text-[var(--lp-ink)]/55` など。

例: `CaseFlow.tsx`, `DemoIntroPage.tsx`, `ServiceJourneyDiagram.tsx`, `InteractionShowcase.tsx`, `DemoLpRoleImpact.tsx`, `FabDrawerNav.tsx`。

ダークモードでも「グレー変数」ではなく**メイン色を薄める**ため、トークン変更の影響を受けにくい。

### 3.5 hex 直書き（`#6b7280`）

| ファイル | 備考 |
|----------|------|
| `components/sections/demo-first/DemoCardMotion.tsx` | 定数 `muted = 'text-[#6b7280]'` でモック内ラベル多数 |
| `components/sections/demo-first/DemoCardMiniMotion.tsx` | 同上 |
| `components/services/hub/lp/ServicesLpRoiCalc.tsx` | インライン／クラスで `#6b7280` |
| `app/globals.css` | `.svc-calc-*`, `.hww-*` ほか上記 |

### 3.6 デモ LP（`DemoLpPage`）

- インラインで `--lp-primary`, `--lp-ink`, `--lp-surface` を注入。
- 補助文は `lpBodyMuted`（→ `slate-500`）や `text-[var(--lp-ink)]/55` が多い。  
  **サイトの `--site-fg-muted` とは独立**。

### 3.7 CSS Modules

- `components/sections/demo-first/DemoFirstReason.module.css`
- `components/sections/demo-first/ReasonLoopDiagram.module.css`  

（本文色より背景・図形が中心。文字は TSX 側が主。）

---

## 4. グローバルだけ変えても残るもの（チェックリスト）

一括で濃くする場合、少なくとも次も同時に見る必要がある。

1. `.svc-lp` の `--s-mute` と `.svc-calc-*` の `#6b7280` 直書き  
2. `.hww-page` の `#374863` / `#43516a`  
3. `lib/content-typography.ts` の `slate-500`〜`700`  
4. `DemoCardMotion` / `DemoCardMiniMotion` の `#6b7280`  
5. 各 TSX の `text-slate-*` / `text-[var(--site-fg)]/80` など  
6. デモ LP の `lpCompareCommon` と `--lp-ink`/opacity  
7. `ServicesLpRoiCalc.tsx` の直書き色  

---

## 5. 変更方針の例（参考・未実施）

- **正本を1つに**: `--site-fg-muted` に統一し、`--s-mute` は `var(--site-fg-muted)` へエイリアス。  
- **content-typography**: `text-slate-600` → `text-[var(--site-fg-muted)]` または新トークン `--site-fg-secondary`。  
- **不透明度パターン**: デザイン上「補助」と「本文弱め」を分けるなら、`/80` をやめ `--site-fg-muted` に寄せる。  
- **コントラスト**: ライトで `#6b7280` on 白はおおよそ 4.5:1 前後。さらに読みやすくするなら `#4b5563` 〜 `#52525b` 付近を検討（要デザイン判断）。

---

## 6. 関連ファイル索引

| 種別 | パス |
|------|------|
| 変数定義 | `app/globals.css`（先頭〜120行、`.svc-lp` 530行付近、`.hww-page` 1438行付近） |
| デザイントークン | `lib/design-tokens.ts` |
| コンテンツ typography | `lib/content-typography.ts`, `components/demo-lp/lpTypography.ts` |

grep 再実行例（作業者向け）:

```bash
rg "site-fg-muted|df-text-muted|--s-mute|text-slate-[567]00|#6b7280" sites/ideal_official --glob "*.{tsx,ts,css}"
```