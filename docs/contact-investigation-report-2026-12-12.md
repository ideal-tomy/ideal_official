# ideal 問い合わせフォーム不具合 調査・対応レポート

作成日: 2026年12月12日（JST）  
対象: `sites/ideal_official/` の `/contact` および問い合わせ API  
目的: これまで実施した調査・提案・コード変更と、それでも本番で届かない理由を引き継ぎ用に整理する。

---

## 1. 結論（いま分かっていること）

| 環境 | 状態 | 備考 |
| --- | --- | --- |
| **ローカル** (`localhost:3000`) | **送信〜Gmail 到達まで成功した事例あり**（2026-12-11 頃） | Turnstile・Webhook・（更新後の）Upstash の組み合わせで通過 |
| **本番** (`www.ideal-dao.com`) | **未解決** | フォームは **`POST /api/contact`** のまま。応答は **Vercel 平文 503**（`x-vercel-error: SERVICE_UNAVAILABLE`） |
| **本番** `/api/contact/submit` | **404**（サイトの Not Found HTML） | Git の `8c10c92`（送信先変更）は **本番で配信されているバンドルに反映されていない** |
| **本番** `/api/contact/estimate-pdf` | **動作** | 空 POST で JSON `invalid_input`（アプリ到達） |

**根本原因は単一ではない。** 少なくとも次が重なっている。

1. **本番の問い合わせ送信 URL が壊れた経路のまま**（`/api/contact` が Vercel 層で 503。アプリの JSON ではない）。
2. **修正コミット（`/api/contact/submit`）が本番の Production デプロイに載っていない**（または古いデプロイがドメインに残っている）。
3. **途中で Turnstile が本番だけ失敗**した期間あり（`challenges.cloudflare.com` 400 → 画面上「確認が完了していません」）。ローカルは届くが本番は届かない、という報告と整合。
4. **当初の Upstash 接続先が無効**（`concrete-penguin-183489.upstash.io` が DNS `ENOTFOUND`）。ローカルで `rate_limit_unavailable` → 503 JSON になる要因だった。

「環境変数が Vercel に1つも無い」という仮説は **誤り**。キー名は登録済み。ただし **値の齟齬・更新後の再ビルド・デプロイ先コミットの取り違え** が問題になっている。

---

## 2. 問い合わせの設計（コード上の正本）

| 項目 | 内容 |
| --- | --- |
| 送信 UI | `components/forms/ContactForm.tsx` |
| 受付 API | `app/api/contact/submit/route.ts`（**2026-12-11 コミット `8c10c92` で移動**） |
| 概算 PDF API | `app/api/contact/estimate-pdf/route.ts` |
| 本体ロジック | `lib/contact/handle-contact.ts` |
| Turnstile | `lib/contact/turnstile.ts` |
| レート制限 | `lib/contact/rate-limit.ts`（本番は Upstash 必須） |
| 配信 | **メールではなく** `CONTACT_WEBHOOK_URL` へ JSON POST（Google Apps Script 等） |

### 必須環境変数（`.env.example` 参照）

- `CONTACT_WEBHOOK_URL` … 必須。無いと 503 `not_configured`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` … 必須
- `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` … **本番（`VERCEL_ENV` あり）では必須**。無い・不通なら 503 `rate_limit_unavailable`
- 任意: `CONTACT_WEBHOOK_SECRET`, `TURNSTILE_ALLOWED_HOSTS`

### アプリが返すエラーと、Vercel 平文 503 の見分け

| 現象 | 典型レスポンス | 意味 |
| --- | --- | --- |
| アプリまで到達 | `application/json`、`ok: false`、日本語 `error` | 実装どおりの拒否・失敗 |
| **Vercel 未到達** | `text/plain`、`The deployment is currently unavailable`、`x-vercel-error: SERVICE_UNAVAILABLE` | **サーバレス関数が起動していない／ルーティング異常** |
| Webhook 失敗 | 502 JSON「送信に失敗しました」 | 受付後の転送失敗 |

本番の「送信に失敗しました」＋ Network が **`api/contact` 503 平文** の場合は **Turnstile 以前に API 経路が死んでいる**。

---

## 3. 時系列の症状

1. **初期（Vercel ログ）**  
   - `POST www.ideal-dao.com/api/contact` → **503**  
   - 詳細パネル **Path Type: `not_found`**（CDN 上で該当ルートが見つからない扱い）

2. **ローカル**  
   - Turnstile 未設定・ホスト不一致 → 400 / 「確認が完了していません」  
   - Upstash 旧ホスト → `[contact] rate limit store error` / 503 JSON `rate_limit_unavailable`

3. **ユーザー作業後（Upstash 再作成・env 更新・再デプロイ等）**  
   - ローカル: **Gmail に `[idealお問い合わせ]` が届く**（成功例あり）  
   - 本番: 「デンジャー」→ 後に **Turnstile 400 多発** → さらに **`/api/contact` 503**（スクショ 2026-12-12 00:01 頃）

4. **レポート執筆時点の外部プローブ**（2026-12-12）  
   - `GET/POST https://www.ideal-dao.com/api/contact` → **503 平文**  
   - `POST https://www.ideal-dao.com/api/contact/submit` → **404 HTML**  
   - `POST https://www.ideal-dao.com/api/contact/estimate-pdf` → **400 JSON**  
   - 本番 `/contact` の JS バンドルは **`/api/contact` に POST**（`/api/contact/submit` **ではない**）

---

## 4. 実施した調査（エージェント側）

### 4.1 コード・リポジトリ

- `app/api/contact/route.ts` が存在することを確認（当時）。
- `handle-contact` / Turnstile / rate-limit / Webhook 配信の流れを読み、503 の出所を整理。
- `docs/public-release-verification.md` に **11月時点から本番 `/api/contact` が 503** と記録あり（未解決継続）。

### 4.2 本番 HTTP プローブ

- `/api/contact` のみ **平文 503** + `x-vercel-error: SERVICE_UNAVAILABLE`。
- 同デプロイ上で `/api/contact/estimate-pdf`・`/api/concierge/chat` 等は **アプリ JSON**。
- **`/api/contact.rsc` に POST** すると **400 JSON**（`invalid_input`）→ **同一 Lambda バンドルは別パスでは動く**が、**`/api/contact` だけ CDN/ルーターで死ぬ** 状態を確認。

### 4.3 依存サービス（ローカル `.env.local` を使った疎通、秘密値はログに出さない）

| 先 | 結果 |
| --- | --- |
| `CONTACT_WEBHOOK_URL`（GAS） | POST テストで **`{"ok":true}`**（転送先は生きている） |
| 旧 Upstash `concrete-penguin-183489.upstash.io` | **DNS ENOTFOUND** |
| 新 Upstash（ユーザー更新後） | **`PONG` 200**（ローカルからは復旧） |
| Turnstile siteverify（ダミートークン） | HTTP 200 / `invalid-input-response`（API 自体は到達） |

### 4.4 Vercel API（CLI 保存トークン、プロジェクト `ideal-official`）

- ビルドログに **`├ ƒ /api/contact`** および **`api/contact` Lambda 出力** は存在。
- それでもランタイムの **`/api/contact` だけ 503 平文** → **ビルド成果物とエッジルーティングの不整合**の疑い。
- Production の **再デプロイが `82ebea9` に張り付いた履歴**と、Git **main の先端 `8c10c92`** が一致しない時期あり。
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`（Production）が **約 1036 文字・`ey` 始まり**の状態を検出（通常の `0x…` サイトキーではない）。**次のフルビルドでクライアントに埋め込むと Turnstile が壊れるリスク**として記録。
- 機密変数は API 上 **復号値を取得できない**ため、「ローカルとバイト一致」の自動検証は **公開鍵以外は未完了**。

### 4.5 本番バンドル解析

- ある時点の本番 JS では **`NEXT_PUBLIC_TURNSTILE_SITE_KEY` がローカルと同じハッシュ**（Turnstile 400 はホスト名側の可能性大）。
- **別時点**ではフォームの fetch 先が **`/api/contact` のまま**（`8c10c92` 未配信）。

---

## 5. 提案したユーザー作業と結果（「ダメだった／効かなかった」一覧）

以下は会話中に案内した手順。**すべてを実施しても本番の安定送信には至っていない**。

| # | 提案内容 | 意図 | 観測された結果・限界 |
| --- | --- | --- | --- |
| 1 | `.env.local` を Vercel と揃える / `npx vercel env pull` | ローカルと本番の差をなくす | ローカルは改善方向。**本番は別問題（ルート 503・デプロイ未反映）が残る** |
| 2 | Upstash DB 再作成し `UPSTASH_REDIS_REST_*` を Vercel + `.env.local` 更新 | `rate_limit_unavailable` 解消 | ローカル **PONG OK**。本番は **依然 `/api/contact` 503** でフォーム未到達 |
| 3 | Vercel Production 環境変数を更新 | 同上 | 更新タイムスタンプは動いた。**再デプロイとコミットの組み合わせが不整合** |
| 4 | **Redeploy**（キャッシュなし推奨） | 環境変数・関数の再生成 | デプロイは READY でも **`/api/contact` 503 が継続**。かつ **古いコミット `82ebea9` の再デプロイ**が行われた期間あり |
| 5 | Cloudflare Turnstile に `localhost` 追加 | ローカル Turnstile 400 解消 | ローカル送信成功に寄与。**本番は `www.ideal-dao.com` / `ideal-dao.com` がウィジェットに残っているか要確認** |
| 6 | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` を「1行の `0x…`」に直す | 誤った長い値の修正 | **未確認／次ビルドでないと効かない**。キャッシュヒット中は古い正しいキーが載り続ける可能性 |
| 7 | Runtime Logs で `[contact]` を見る | Webhook / Redis エラー特定 | **403 平文のため関数未実行**。アプリログは出ない |
| 8 | 「環境変数が丸ごと無い」前提で SMTP 等を探す | 設定漏れ疑い | **誤判定**。Webhook 方式が正しい |

---

## 6. 実施したコード変更

### コミット `8c10c92`（2026-12-11）「問い合わせ調整」

| 変更 | 内容 |
| --- | --- |
| `app/api/contact/route.ts` | **`app/api/contact/submit/route.ts` へ移動**（受付ハンドラのパス変更） |
| `ContactForm.tsx` | 送信先を **`/api/contact/submit`** に変更 |
| `.env.example` | コメント上のパスを `submit` に合わせる |

### 変更の狙い

- 本番で **`/api/contact` だけ** Vercel 503・`not_found` になる事象に対し、**同居する `estimate-pdf` と同階層ではなく、`submit` サブパスへ逃がす**ワークアラウンド。

### 変更後も本番で直らない理由（観測）

- **本番に配信されている JS は依然 `POST /api/contact`**（`8c10c92` 未デプロイ or 旧 Production がドメインに残存）。
- 仮に `submit` が載っても、**デプロイとドメインの割当確認が必須**（下記「次の調査」）。

ローカルでは `POST /api/contact/submit` が **400 `missing_token`**（Turnstile なし）まで到達し、**旧 `/api/contact` は 404** になることを確認済み。

---

## 7. エラー表示とユーザー向け文言の対応

| 画面の文言 | 主な原因（調査上） |
| --- | --- |
| 確認が完了していません。しばらくしてから再度お試しください。 | **クライアント**: Turnstile トークンなし（`ContactForm`）。**本番**: Cloudflare 400 でウィジェット失敗 |
| 確認が完了していません。ページを再読み込みして… | **サーバ**: Turnstile 検証失敗（`turnstile.ts`） |
| 送信に失敗しました。しばらくしてから再度お試しください。 | **サーバ** 502 Webhook 失敗、または **fetch 失敗**／**503 平文**を JSON と解釈できない場合のフォールバック |
| Network: `api/contact` **503** 平文 | **Vercel ルーティング／関数未起動**（アプリ外） |

---

## 8. 次の調査者向けチェックリスト（未実施・優先度高）

1. **Vercel → Deployments → Production が指す Git SHA**  
   - **必ず `8c10c92`（またはそれ以降）か**  
   - `82ebea9` の **Redeploy だけ**になっていないか  
   - ドメイン `www.ideal-dao.com` の **Assigned Deployment** を確認

2. **デプロイ後の確認（キャッシュバイパス）**  
   - 本番 `/contact` の chunk を開き、文字列 **`/api/contact/submit`** があるか  
   - `POST /api/contact/submit` が **404 でなく JSON** になるか

3. **`/api/contact` 503 の Vercel サポートエスカレーション**  
   - ビルドに `api/contact` があるのに CDN が `not_found` / `SERVICE_UNAVAILABLE`  
   - 例: `x-vercel-id`（`hnd1::…`）とデプロイ ID `dpl_…` を添付

4. **Turnstile（Cloudflare）**  
   - ウィジェットのホスト: `www.ideal-dao.com`, `ideal-dao.com`, `localhost`  
   - Vercel の `NEXT_PUBLIC_TURNSTILE_SITE_KEY` が **`0x` + 短い文字列1行**か（1036 文字の値は要修正）

5. **機密 env の値確認（手動）**  
   - Production の `TURNSTILE_SECRET_KEY`, `CONTACT_WEBHOOK_URL`, Upstash 2 つが **ローカルと同一か**  
   - 変更後は **新規デプロイ必須**（Redeploy だけでは不十分なケースあり）

6. **Runtime Logs**  
   - `/api/contact/submit` が 200/4xx JSON を返すようになってから初めて `[contact]` / webhook ログが意味を持つ

---

## 9. 参考リンク・ファイル

- 公開検証メモ: `docs/public-release-verification.md`
- 環境変数テンプレ: `.env.example`
- 単体テスト: `npm test`（`lib/contact/*.test.ts`、29 件パス）

---

## 10. レポート執筆時点のスナップショット

```
POST https://www.ideal-dao.com/api/contact          → 503  SERVICE_UNAVAILABLE（平文）
POST https://www.ideal-dao.com/api/contact/submit → 404  HTML Not Found
POST https://www.ideal-dao.com/api/contact/estimate-pdf → 400 JSON
本番フォーム JS の POST 先: /api/contact（/api/contact/submit ではない）
Git main 先端: 8c10c92 問い合わせ調整（submit へ移動済み）
```

---

## 11. 本レポートの位置づけ

- **ユーザー依頼により作成**。今後の別ルート調査のたたき台。
- 本レポートは **PRODUCT_SPEC 代替ではない**。実装の正本はコードと `.env.example`。
- ここに書いた「ダメだった提案」は **当時の証拠に基づく**。**デプロイ SHA とドメイン割当を直せば `submit` 案はまだ検証途中**であり、「永久に無効」とは断定しない。