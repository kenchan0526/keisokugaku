# 計測学 ステップ解法＆試験対策問題集

計測学の試験対策用 Web アプリ（オフライン完全対応 PWA・KaTeX 数式描画・演習モード・A4 印刷最適化・iOS PWA 印刷ガイド・バージョン履歴管理・Vitest 自動検証搭載）です。

> **現在のステータス：準備中（v1.1.0）**  
> `_materials/` に講義資料・演習問題・過去問が未投入のため、各章・公式シート・再現性ステップ解法まとめ・頻出表はすべて「準備中」として枠組みを整備しています。資料の配置後に内容を順次反映します。

## 主な機能

- **オフライン完全対応 PWA：** `vite-plugin-pwa` + ローカル同梱 KaTeX（`woff2` のみプリキャッシュ）
- **演習モード：** 解答・ステップ解説・キーワードをぼかし表示（タップ / Enter で個別開示、スクリーンリーダー配慮）
- **復習リスト＆インクリメンタル検索：** `localStorage` 保存の苦手マーク管理＋全章横断検索
- **4つの横断ビュー：** 復習リスト ／ 公式シート ／ 再現性ステップ解法 ／ 頻出表（検索・ハイライト・先頭列固定）
- **A4 印刷最適化：** 章ごと／分野ごと改ページ、大規模表の見出し行自動繰り返し、iOS ホーム画面 PWA 向け Safari 印刷 URL 連携ガイド
- **全端末ハンバーガーメニュー＆変更履歴モーダル：** どの画面幅・スクロール位置からでも目次・ツール・更新履歴へアクセス可能
- **自動品質ガード（Vitest）：** バージョン履歴一致、検索カタログ整合性、生テキスト数式混入チェック、印刷 URL テスト

## 教材の追加手順

1. **講義資料・過去問を配置する**
   - 元の PDF・画像・数表資料をプロジェクト直下の `_materials/`（`.gitignore` 済み）に配置します。
2. **教材データを組み込む**
   - `PROMPTS.md` の手順に従い、各章データ（`src/data/chapter*.tsx`）・公式シート・ステップ解法・頻出表を順次実装します。
   - 章を追加する場合は `src/types/content.ts` の `ChapterId`、`src/data/chaptersMeta.ts`、`src/App.tsx`（`React.lazy`）、`src/data/searchIndex.ts` を同期します。
3. **検証してデプロイ**
   ```bash
   npm run lint
   npm run test
   npm run build
   ```
   GitHub へ push し、Vercel 等の静的ホスティングで本番公開します。

## ディレクトリ構成

```text
src/
├── config/siteConfig.ts        # 科目名・略称・storagePrefix・印刷タイトル（単一ソース）
├── types/content.ts            # 章ID・問題・語句・フローチャート等の型定義
├── chapters/                   # 章ビュー（React.lazy で遅延ロード）
├── data/                       # 章別データ・目次メタ・検索カタログ・変更履歴・ステップ解法・頻出表
├── components/
│   ├── common/                 # PreparationNotice, ProblemCard, GlossaryCard, StepGuidePage, ReferenceTablesPage 等
│   ├── layout/                 # Header, Sidebar, SearchBox, ChapterNavFooter
│   └── views/                  # FormulaSheetView, ReviewListView
├── context/                    # PracticeModeContext, ReviewMarkContext
├── utils/printHelper.ts        # iOS PWA 判定・印刷URL生成/解析
└── __tests__/                  # Vitest 自動テスト
```

## 開発コマンド

- `npm run dev`：開発サーバー起動
- `npm run lint`：ESLint チェック
- `npm run test`：Vitest 自動テスト実行
- `npm run build`：TypeScript 型チェック＋本番ビルド＋PWA 生成
- `npm run preview`：ビルド成果物のプレビュー
