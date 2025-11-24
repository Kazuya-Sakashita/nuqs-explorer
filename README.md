# nuqs-explorer

[`nuqs`](https://nuqs.dev/) を使って
**URL クエリパラメータと UI 状態をフル連携**させるデモアプリです。

- 検索キーワード
- カテゴリ
- タグ
- 並び替え（新着 / 人気）
- お気に入りタブ
- ページ番号
- 一覧の表示モード（グリッド / リスト）
- 詳細モーダル（`itemId`）

といった状態を **すべて URL に載せて管理**し、
ページをリロードしたり URL を共有しても、
同じ状態が完全に再現できることを確認できます。

モックデータのみで動作するので、バックエンドは不要です。

---

## デモのイメージ

- `/`
  - nuqs の概要紹介 + `/items` への案内
- `/items`
  - 記事風のアイテム一覧
  - クエリパラメータと同期した検索 UI
  - ページング付きの結果表示
  - アイテム詳細を URL ベースで開くモーダル

---

## 主な機能

### 🔍 検索・フィルタ

- キーワード検索（タイトル・説明）
- カテゴリフィルタ
  `all / frontend / backend / tooling`
- タグフィルタ（AND 条件）
  - 例: `?tags=react&tags=nextjs`

### ⭐ 並び替え・タブ

- 並び替え
  - `latest`: 投稿日時の新しい順
  - `popular`: お気に入り数の多い順
- お気に入りタブ
  - `tab=all` : 全件
  - `tab=favorites` : お気に入り数が一定以上のものだけ

### 📑 ページネーション

- 1ページあたり 5 件表示
- `page` クエリでページを管理
  - 例: `?page=2`
- クライアント側で `slice` して表示を切り替え

### 🧱 表示モード切り替え

- グリッド表示 / リスト表示
- `view=grid` / `view=list` で URL と同期

### 🪟 詳細モーダル

- アイテムをクリックするとモーダルで詳細表示
- `itemId` クエリで開閉状態を管理
  - 例: `?itemId=3`
- URL を共有しても同じアイテムが開いた状態からスタート

---

## 技術スタック

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **UI**: React, Tailwind CSS
- **URL 状態管理**: [nuqs](https://nuqs.dev/)
  - `useQueryState`
  - `useQueryStates`
  - `NuqsAdapter`（`nuqs/adapters/next/app`）

---

## セットアップ

```bash
# クローン
git clone <this-repo-url>
cd nuqs-explorer

# 依存関係インストール
npm install
# or
# yarn
# pnpm install

# 開発サーバー起動
npm run dev
```
ブラウザで
- http://localhost:3000/
- http://localhost:3000/items

にアクセスしてください。

---
## ディレクトリ構成（抜粋）
```
src/
  app/
    layout.tsx          # NuqsAdapter でアプリ全体をラップ
    page.tsx            # トップページ（nuqs の紹介）
    items/
      page.tsx          # items 一覧のページ（サーバーコンポーネント）
      _components/
        ItemsSearchControls.tsx  # 検索・フィルタ UI（nuqs で URL 更新）
        ItemsViewToggle.tsx      # グリッド/リスト表示切り替え
        ItemsResultsSection.tsx  # 検索・ソート・ページング（クライアント側で実行）
        ItemsList.tsx            # 一覧表示（view に応じて描画）
        ItemDetailModal.tsx      # itemId クエリと連動した詳細モーダル
  lib/
    mockData.ts          # モックデータと型定義
    searchParams.ts      # searchParamsCache と nuqs パーサー定義
```
## nuqs の使いどころ
このサンプルでは、nuqs を次のように使っています。

### 1. Adapter の設定
```tsx
// src/app/layout.tsx
import { NuqsAdapter } from "nuqs/adapters/next/app";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <NuqsAdapter>{children}</NuqsAdapter>
      </body>
    </html>
  );
}
```
### 2. 検索条件を URL と同期
```tsx
// ItemsSearchControls.tsx（イメージ）

const [query, setQuery] = useQueryStates({
  q: parseAsString.withDefault(""),
  category: parseAsStringEnum(["all", "frontend", "backend", "tooling"] as const).withDefault("all"),
  sort: parseAsStringEnum(["latest", "popular"] as const).withDefault("latest"),
  tab: parseAsStringEnum(["all", "favorites"] as const).withDefault("all"),
  tags: parseAsArrayOf(parseAsString).withDefault([]),
});
```
### 3. クライアント側で検索・ページング
```tsx
// ItemsResultsSection.tsx（イメージ）

const [filters] = useQueryStates({ ... });
const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));

const filteredItems = useMemo(
  () => applyFiltersAndSort(items, filters),
  [items, filters]
);

const pagedItems = filteredItems.slice(
  (page - 1) * PAGE_SIZE,
  page * PAGE_SIZE
);
```
### このリポジトリの目的
- nuqs を「README どおり」に試せる Next.js App Router サンプル
- URL クエリベースで 状態を完全再現できる UI の実装例
- Qiita / ブログ記事からリンクしやすいデモ用リポジトリ

---

## 📚 参考リンク（公式ドキュメントのみ）

### ▶ nuqs（公式）
- 公式サイト
  https://nuqs.dev
- パーサー一覧
  https://nuqs.dev/docs/parsers
- useQueryState
  https://nuqs.dev/docs/batching
- Next.js App Router Adapter
  https://nuqs.dev/docs/adapters#nextjs-app-router


---

### ▶ Next.js（公式）
- App Router
  https://nextjs.org/docs/app
- Server Components / Client Components
  https://nextjs.org/docs/app/building-your-application/rendering
- Routing
  https://nextjs.org/docs/app/building-your-application/routing

---

### ▶ React（公式）
- useMemo
  https://react.dev/reference/react/useMemo
- useEffect
  https://react.dev/reference/react/useEffect
- React 公式 Learn
  https://react.dev/learn

---

### ▶ Tailwind CSS（公式）
- Tailwind CSS
  https://tailwindcss.com
