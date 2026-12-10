# ideal 公式サイト 公開状態の検証

検証日 2026年12月11日（JST）  
対象 [公開サイト](https://www.ideal-dao.com/) と、アーカイブ整理後のローカル本番ビルド

## 判定

**公開サイトは閲覧できる一方、問い合わせの受付は正常と判定できません。** 公開の `/api/contact` は GET と空入力の POST の両方で、Vercel の `503 SERVICE_UNAVAILABLE` を返しました。概算PDFの生成・フォームへの添付は公開環境で動作しています。ローカルでは、外部サービスを模擬した問い合わせの受付・転送が通過しました。

公開環境の実送信、受信先への到着と返信、Vercel・Cloudflare・Upstash 側の設定値やログは確認できていません。Vercel連携で参照できる範囲から対象プロジェクトを特定できず、503の原因は未特定です。今回の確認では設定変更やデプロイを行っていません。

## アーカイブ整理

- 旧記事の再生成スクリプトと、動画フォルダの空のプレースホルダーを [旧実装の保管先](./archive/source/) に移動しました。元原稿が作業開始時点で存在しなかったため、実行できない `prepare:articles` は npm スクリプトから外しました。公開記事19件の本文は `content/articles/` を使用しています。
- アーカイブ外のJSONは `package.json`、`package-lock.json`、`tsconfig.json` の3件です。順に依存・スクリプト管理、依存バージョンの固定、型チェックに使用します。`public/` にJSONはありません。
- アプリ、データ、コンポーネント、テスト、公開ページを起点に、通常のモジュール参照を静的に検査しました。対象281ファイルで、到達しない実装ファイルはありませんでした。ビルド・テストの設定とローカルキャッシュは開発環境の構成に含まれます。
- `docs/PRODUCT_SPEC.md` は作業開始時点で削除状態でした。READMEの切れたリンクを整理しました。`AGENTS.md` には旧参照が残っているため、今後の仕様書の保管先が決まった段階で揃える必要があります。

## テスト結果

| 範囲 | 実施内容 | 結果 |
| --- | --- | --- |
| ローカルビルド | `npm run build` | 成功。TypeScriptと静的ページ85件の生成を通過 |
| 問い合わせの単体テスト | `npm test` | 29件通過。入力、迷惑送信の判定、Turnstileの失敗処理、Webhookの設定・転送、レート制限を確認 |
| ローカルHTTP・PDF | 本番モードのNext.jsを起動し、Turnstile検証・Redis・Webhookを模擬 | 概算PDFの生成と読み込み、正常入力のPDF付き転送、認証ヘッダー、空入力とトークンなしの拒否、ハニーポットで転送されないこと、Webhook失敗時の502、上限時の429と `Retry-After` を確認 |
| 問い合わせ画面・本番 | PC幅1280px、スマートフォン幅390pxで表示 | 両方でHTTP 200、入力欄4つ、空欄エラー、横はみ出しなし。Turnstileのスクリプトとチャレンジ関連リソースの応答を確認 |
| 概算PDF・本番 | 概算ダイアログから選択・算出・添付まで操作 | PDF APIは200。応答のPDFは1ページとして読み込め、フォームに添付済みと表示 |
| 問い合わせ受付・本番 | `/api/contact` のGETと空のJSONによるPOST | 両方503。GETは平文で `The deployment is currently unavailable`、応答ヘッダーは `x-vercel-error: SERVICE_UNAVAILABLE` |
| 本番のHTTPS | HTTP・裸ドメインからのリダイレクト、証明書、HSTS | HTTPは308でHTTPSへ、裸ドメインは307で `www` へ。証明書検証は成功、TLS 1.3、HSTSあり |
| 分離・秘密情報 | 公開URL、作業ツリー、Git管理対象、ブラウザー用バンドル | アーカイブの公開URLの代表例は404。`.env.local` はGitの無視対象で、環境ファイルの追跡対象は `.env.example` のみ。テキスト404件の代表的な資格情報パターンと、確認したサーバー用環境変数名のクライアントバンドル混入は今回の検査で検出されなかった |
| 依存関係 | `npm audit` と `npm audit --omit=dev` | 全体17件（重大2、高11、中3、低1）。本番依存6件（重大1、高5）。ロックファイル上の判定 |
| ESLint | リポジトリ全体 | エラー9件、警告1件。主に `react-hooks/set-state-in-effect` と `prefer-const`。詳細は下記 |
| Playwright | 操作・スモーク・ビジュアルの全27件 | 22件通過、5件失敗。ビジュアル2件は比較画像がないため未判定 |

公開観測先 [お問い合わせ](https://www.ideal-dao.com/contact) · [問い合わせAPI](https://www.ideal-dao.com/api/contact) · [サイトマップ](https://www.ideal-dao.com/sitemap.xml) · [robots.txt](https://www.ideal-dao.com/robots.txt)

## 問題点と改善の優先順位

| 優先 | 問題と根拠 | 改善と完了条件 |
| --- | --- | --- |
| 最優先 | 本番の問い合わせ受付が503。フォームとPDF APIは別途応答しており、受付経路の復旧確認が必要 | Vercelで本番ドメインの割当先、対象デプロイ、`/api/contact` のルーティングと実行ログを照合する。Webhook・Turnstile・Upstash の本番設定と疎通を確認し、有効なテスト問い合わせの受付、指定受信先への到着、PDF添付を確認する |
| 最優先 | 本番依存に重大1件・高5件。ロック済みの Next.js 16.0.11、Zod 4.1.12 などが監査対象 | 実際に公開しているデプロイの依存バージョンを特定し、対象の修正済みバージョンへ更新する。画像最適化、PDF、問い合わせ、主要導線を再確認し、再監査する |
| 高 | サイトマップ37件とrobots.txtが `ideal.example.com` を指している | `NEXT_PUBLIC_SITE_URL` に正規の公開オリジンを設定し、サイトマップのURLが公開サイトを指すことを確認する。旧URLへのリダイレクトも点検する |
| 高 | 公開の `/`・`/contact`・`/demos` に、CSP、フレーム埋め込み制限、`X-Content-Type-Options`、`Referrer-Policy`、`Permissions-Policy` が確認できなかった | Next.jsまたは配信側で設定する。CSPは Turnstile・フォント・埋め込みの動作を検証できる形で段階的に適用し、最終レスポンスのヘッダーと画面を確認する |
| 中 | 概算PDF APIにアプリ側の回数制限がなく、受付側の添付チェックは容量とPDFの先頭識別まで。Webhook転送に明示タイムアウトもない | PDF生成の回数とリクエストサイズを制限する。問い合わせ添付がサイト生成PDFであることをサーバー側で検証できる設計を検討し、Webhook転送にタイムアウトと失敗の監視を加える |
| 中 | 6件のデモLPが参照する動画URLは本番で404 | 動画を掲載する場合は対応ファイルを揃える。静止画で運用する場合は動画指定を整理し、不要な通信を止める |
| 中 | ESLintエラーと回帰テストの失敗が残っている | 画面の仕様に合わせてテストの画面幅・待機・スクロール条件を見直す。基準画像を管理し、全テストが通過する状態をリリース条件にする |

依存関係の主な参照先 [Next.js の重大なアドバイザリ](https://github.com/advisories/GHSA-2464-fhr4-w9xw) · [Zod のアドバイザリ](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) · [Sharp のアドバイザリ](https://github.com/advisories/GHSA-wq5f-xc86-pv6w)

設定の参照先 [Next.js のレスポンスヘッダー設定](https://nextjs.org/docs/app/api-reference/config/next-config-js/headers) · [Cloudflare の Turnstile サーバー検証](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)

## 回帰テストの未通過項目

- LAB導線1件。デスクトップの実行条件で、テストがモバイル用のメニューボタンを待ち続けた。個別確認ではPC・スマートフォンの各ナビからLABに到達した。スマートフォンの公開ページでは「計器を動かす」が表示され、テストが `.first()` で選ぶ最初のリンクは非表示だった。
- フッター案内2件。トップと旧 `/services` を対象に、末尾スクロール後の案内表示を待つテストがタイムアウトした。案内の検出位置へ直接スクロールする再確認では、旧 `/services` からトップへリダイレクトした場合に案内が表示され、トップを直接開いた場合は待機時間内に確認できなかった。
- ビジュアル2件。PCとスマートフォンのトップの比較基準画像が存在せず、差分を判定できなかった。
- ESLintの対象は `KnowledgeToSearchDemo.tsx`、`FooterConcierge.tsx`、`WelcomeConcierge.tsx`、`PremiumDialog.tsx`、`Accordion.tsx`。

## 確認範囲

公開環境では通常の画面操作、公開レスポンス、一度の空入力送信を確認しました。実データを含む送信、外部受信先への配信、負荷試験、実際の攻撃手順による検証は対象外です。依存関係の重大度はアドバイザリ上の判定で、公開デプロイの個別条件への該当は別途確認が必要です。
