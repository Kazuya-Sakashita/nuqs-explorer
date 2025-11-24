// src/lib/mockData.ts

export type ItemCategory = "frontend" | "backend" | "tooling";

export type Item = {
  id: string;
  title: string;
  description: string;
  category: ItemCategory;
  tags: string[];
  favorites: number;
  createdAt: string;
};

export const allItems: Item[] = [
  {
    id: "1",
    title: "nuqs で URL クエリ管理をシンプルに",
    description: "URL クエリと状態管理をいい感じにしてくれる nuqs の紹介。",
    category: "tooling",
    tags: ["nuqs", "nextjs"],
    favorites: 25,
    createdAt: "2025-01-15T09:00:00.000Z",
  },
  {
    id: "2",
    title: "Zustand 入門 – 軽量な状態管理ライブラリ",
    description: "Redux より軽く扱える Zustand の基本的な使い方をまとめました。",
    category: "tooling",
    tags: ["zustand", "react"],
    favorites: 5,
    createdAt: "2024-12-20T10:00:00.000Z",
  },
  {
    id: "3",
    title: "TanStack Query でデータフェッチを整理する",
    description: "キャッシュやローディング管理を任せられる TanStack Query の実践ガイド。",
    category: "tooling",
    tags: ["react-query", "tanstack-query", "react"],
    favorites: 18,
    createdAt: "2024-11-05T13:00:00.000Z",
  },
  {
    id: "4",
    title: "Storybook でコンポーネントカタログを作る",
    description: "UI コンポーネントをカタログ化して開発体験を改善する方法。",
    category: "tooling",
    tags: ["storybook", "frontend"],
    favorites: 9,
    createdAt: "2024-10-01T08:30:00.000Z",
  },
  {
    id: "5",
    title: "Vitest + Testing Library で React テストを始める",
    description: "Jest 代替としての Vitest と Testing Library の組み合わせを紹介。",
    category: "tooling",
    tags: ["testing", "react", "vitest"],
    favorites: 14,
    createdAt: "2024-09-15T07:45:00.000Z",
  },
  {
    id: "6",
    title: "Next.js App Router 入門",
    description: "App Router と RSC を使ったモダンな構成の解説記事です。",
    category: "frontend",
    tags: ["nextjs", "react"],
    favorites: 12,
    createdAt: "2025-01-10T10:00:00.000Z",
  },
  {
    id: "7",
    title: "React Hook Form + Zod で型安全なフォーム",
    description: "バリデーションと型定義をセットで扱えるフォーム実装パターン。",
    category: "frontend",
    tags: ["react", "zod", "react-hook-form"],
    favorites: 21,
    createdAt: "2024-12-05T11:20:00.000Z",
  },
  {
    id: "8",
    title: "Tailwind CSS でコンポーネントを設計する",
    description: "ユーティリティクラスを組み合わせて再利用しやすい UI を作るコツ。",
    category: "frontend",
    tags: ["tailwind", "css"],
    favorites: 7,
    createdAt: "2024-11-22T09:10:00.000Z",
  },
  {
    id: "9",
    title: "Framer Motion でリッチなアニメーションを付ける",
    description: "React アプリに自然なアニメーションを追加するための基本テクニック。",
    category: "frontend",
    tags: ["framer-motion", "react"],
    favorites: 19,
    createdAt: "2024-11-01T15:00:00.000Z",
  },
  {
    id: "10",
    title: "TypeScript で React コンポーネント設計を安定させる",
    description: "Props の型定義やユニオン型を活用したコンポーネント設計パターン。",
    category: "frontend",
    tags: ["typescript", "react"],
    favorites: 11,
    createdAt: "2024-10-10T16:30:00.000Z",
  },
  {
    id: "11",
    title: "Rails × Next.js フルスタック連携",
    description: "API とフロントを分けた構成での開発ポイント。",
    category: "backend",
    tags: ["rails", "nextjs"],
    favorites: 8,
    createdAt: "2025-01-05T12:00:00.000Z",
  },
  {
    id: "12",
    title: "Prisma で型安全な DB アクセスを実現する",
    description: "スキーマ駆動でデータベースアクセスを行う Prisma の解説。",
    category: "backend",
    tags: ["prisma", "typescript"],
    favorites: 17,
    createdAt: "2024-12-18T14:00:00.000Z",
  },
  {
    id: "13",
    title: "Supabase Auth で認証基盤を手早く構築する",
    description: "メール認証・OAuth を含む認証機能を Supabase で構築する手順。",
    category: "backend",
    tags: ["supabase", "auth"],
    favorites: 20,
    createdAt: "2024-11-28T18:30:00.000Z",
  },
  {
    id: "14",
    title: "Background Job としての Sidekiq 入門",
    description: "非同期処理や定期実行ジョブを Rails で扱うための Sidekiq 解説。",
    category: "backend",
    tags: ["rails", "sidekiq"],
    favorites: 6,
    createdAt: "2024-10-20T06:15:00.000Z",
  },
  {
    id: "15",
    title: "API 設計の基本 – REST とエラーレスポンス",
    description: "RESTful なエンドポイント設計と、クライアントに優しいエラー設計の考え方。",
    category: "backend",
    tags: ["api", "rest"],
    favorites: 13,
    createdAt: "2024-09-30T19:00:00.000Z",
  },
];

export type GetItemsParams = {
  q?: string;
  category?: "all" | ItemCategory;
  tags?: string[];
  sort?: "latest" | "popular";
  tab?: "all" | "favorites";
};

/**
 * サーバー側では検索・フィルタは行わない。
 * クライアント側で ItemsResultsSection がすべて実行する。
 */
export async function getItems() {
  return {
    items: allItems,
    total: allItems.length,
  };
}
