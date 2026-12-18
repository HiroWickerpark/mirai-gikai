# みらい議会＠奈良市

奈良市議会の議案・審議結果・一般質問・議員名簿を、公式資料に基づいて閲覧できるサイトです。

> **これは政党チームみらいが運営しているものではありません。**
> 本サイトは個人が非公式に運営しています。奈良市・奈良市議会の公式サイトでもありません。

本リポジトリは [team-mirai/mirai-gikai](https://github.com/team-mirai/mirai-gikai) のフォークです（本家サイト: https://gikai.team-mir.ai/ ）。fork ガイドライン（[FORK_GUIDELINES.md](./FORK_GUIDELINES.md)）に従い、名称・ロゴ・トップ画像・カラーテーマ・免責文言・ソース公開リンクを変更しています。ライセンスは AGPL-3.0 です（[LICENSE](./LICENSE)）。

## 改変内容（2026-12-17、AGPL-3.0 第5条(a)に基づく明示）

名取市版のような「閲覧専用」構成に改修しました。

- 除去: AIチャット、法案インタビュー、トピック分析、worker、admin管理画面、Supabase一式
- データ層: Drizzle ORM + @neondatabase/serverless（Neon / Postgres）。スキーマは `sessions / bills / general_questions / members` の新規設計（`web/src/lib/db/schema.ts`、マイグレーションSQLは `db/migrations/`）
- 画面: トップ（会期タブ：議案全件・議員別一般質問カード）、議案個別ページ `/bills/[id]`、議員名簿、このサイトについて・利用規約・プライバシーポリシー
- ブランディング: サイト名「みらい議会＠奈良市」、独自ロゴ・favicon・OGP・AI生成トップ画像（キャプション明記）、チームみらいのブランドカラー不使用、免責文言と fork版リポジトリへのリンクをフッター等に掲載

## 開発

```bash
pnpm install
pnpm dev          # web 開発サーバー
pnpm typecheck
pnpm lint
pnpm test
ALLOW_JSON_FALLBACK=1 pnpm build   # DBなしローカルビルド確認
```

## データと環境変数

- **本番は Neon が必須**です。接続文字列は Vercel 環境変数 `DATABASE_URL` にのみ設定し、コード・コミットに書かないでください。
- `DATABASE_URL` 未設定時はローカル検証用に JSON を直接読むフォールバックがあります。探索順は `$NARA_DATA_DIR` → `../data`（`mirai-gikai-nara/data`）→ `data/` → 同梱モック（`web/src/lib/data/mock/`）。production では `ALLOW_JSON_FALLBACK=1` が無いとエラーになり、モック表示のまま公開される事故を防ぎます。
- JSON スキーマ: `sessions.json` / `bills.json` / `questions.json`（`general_questions.json` も可）/ `members.json`。各要素の形は `web/src/lib/types.ts` を参照してください。

## Neon への投入（seed）

```bash
# 検証のみ（DB不要）
pnpm seed:dry-run

# マイグレーション適用＋データ投入（全件入れ替え）
DATABASE_URL=... pnpm seed
```

seed は `db/migrations/*.sql` を適用したうえで、JSON データをトランザクションで入れ替えます。実データJSONはリポジトリ直下の `data/` に置きます（公式資料に基づく公開情報のみ）。Vercel の build は `DATABASE_URL` が設定されていれば seed を自動実行し、未設定ならスキップします。そのため、Neon の画面で SQL を貼る作業は不要で、週次更新もデータJSONの更新とデプロイで Neon に反映されます。`DATABASE_URL` は Production 環境だけに設定してください（Preview のビルドで本番DBを入れ替えないため）。

## 掲載方針

- 議案は報告・諮問・決議・請願を含めて全件掲載。結果欄に「ー」だけを使わず「議決なし」「採決予定」等の言葉で表示します。
- 一般質問は議員1人ごとのカードで、評価・点数付けはしません。
- 未公表の採決結果や質疑は推測で書きません。会派別賛否は公式に公表されている範囲のみ掲載します。
