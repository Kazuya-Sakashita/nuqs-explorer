// src/app/items/_components/ItemsResultsSection.tsx
"use client";

import { useMemo } from "react";
import {
  useQueryStates,
  useQueryState,
  parseAsString,
  parseAsArrayOf,
  parseAsInteger,
  parseAsStringEnum,
} from "nuqs";
import type { Item } from "@/lib/mockData";
import { ItemsList } from "./ItemsList";

// nuqs 用のパーサー
const categoryParser = parseAsStringEnum([
  "all",
  "frontend",
  "backend",
  "tooling",
] as const).withDefault("all");

const sortParser = parseAsStringEnum(["latest", "popular"] as const).withDefault(
  "latest",
);

const tabParser = parseAsStringEnum(["all", "favorites"] as const).withDefault(
  "all",
);

const viewParser = parseAsStringEnum(["grid", "list"] as const).withDefault(
  "list",
);

const pageParser = parseAsInteger.withDefault(1);
const tagsParser = parseAsArrayOf(parseAsString).withDefault([]);
const qParser = parseAsString.withDefault("");

const PAGE_SIZE = 5;

type Props = {
  items: Item[];            // 全件（モックデータ）
  view: "grid" | "list";    // サーバーから渡ってきた初期 view
};

export function ItemsResultsSection({ items, view }: Props) {
  // URL と同期している検索・フィルタの状態
  const [filters] = useQueryStates({
    q: qParser,
    category: categoryParser,
    sort: sortParser,
    tab: tabParser,
    tags: tagsParser,
  });

  // page & view も URL から読む
  const [page, setPage] = useQueryState("page", pageParser);
  const [urlView] = useQueryState("view", viewParser);

  // ★検索・フィルタ・ソート
  const filtered = useMemo(() => {
    let result = items;

    // キーワード
    if (filters.q) {
      const lower = filters.q.toLowerCase();
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(lower) ||
          item.description.toLowerCase().includes(lower),
      );
    }

    // カテゴリ
    if (filters.category && filters.category !== "all") {
      result = result.filter((item) => item.category === filters.category);
    }

    // タグ（AND）
    if (filters.tags && filters.tags.length > 0) {
      result = result.filter((item) =>
        filters.tags.every((tag) => item.tags.includes(tag)),
      );
    }

    // お気に入りタブ
    if (filters.tab === "favorites") {
      result = result.filter((item) => item.favorites >= 10);
    }

    // ソート
    result = [...result].sort((a, b) => {
      if (filters.sort === "latest") {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      }
      return b.favorites - a.favorites;
    });

    return result;
  }, [
    items,
    filters.q,
    filters.category,
    filters.tags,
    filters.tab,
    filters.sort,
  ]);

  // ページング
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const safePage = useMemo(() => {
    if (page < 1) return 1;
    if (page > totalPages) return totalPages;
    return page;
  }, [page, totalPages]);

  const start = (safePage - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const currentItems = filtered.slice(start, end);

  const go = (next: number) => {
    const safe = Math.min(Math.max(next, 1), totalPages);
    setPage(safe);
  };

  // view は URL 優先
  const effectiveView = urlView ?? view;

  return (
    <div className="space-y-3">
      <div className="text-xs text-slate-500 flex justify-between">
        <span>
          {total} 件中 {currentItems.length} 件を表示（ページ {safePage} / {totalPages}）
        </span>
      </div>

      <ItemsList items={currentItems} view={effectiveView} />

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 text-sm mt-2 text-slate-800">
          <button
            onClick={() => go(safePage - 1)}
            disabled={safePage <= 1}
            className="px-2 py-1 border rounded border-slate-300 bg-white text-slate-800 disabled:opacity-50 hover:bg-slate-50"
          >
            前へ
          </button>
          <span>
            {safePage} / {totalPages}
          </span>
          <button
            onClick={() => go(safePage + 1)}
            disabled={safePage >= totalPages}
            className="px-2 py-1 border rounded border-slate-300 bg-white text-slate-800 disabled:opacity-50 hover:bg-slate-50"
          >
            次へ
          </button>
        </div>
      )}
    </div>
  );
}
