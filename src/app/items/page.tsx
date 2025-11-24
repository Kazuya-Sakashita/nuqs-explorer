// src/app/items/page.tsx
export const dynamic = "force-dynamic";

import { searchParamsCache } from "@/lib/searchParams";
import { getItems } from "@/lib/mockData";
import { ItemsSearchControls } from "./_components/ItemsSearchControls";
import { ItemsViewToggle } from "./_components/ItemsViewToggle";
import { ItemsResultsSection } from "./_components/ItemsResultsSection";
import { ItemDetailModal } from "./_components/ItemDetailModal";

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default async function ItemsPage({ searchParams = {} }: PageProps) {
  const { view, itemId } = searchParamsCache.parse(searchParams);

  // ★ 全件だけ取得（検索・絞り込みはクライアントでやる）
  const { items } = await getItems();

  const effectiveItemId = itemId || null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="space-y-4 p-4 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">Nuqs Explorer</h1>
        <p className="text-sm text-slate-600 mb-4">
          URL のクエリパラメータだけで一覧の状態を再現できるデモです。
        </p>

        <ItemsSearchControls />

        <div className="flex justify-between items-center">
          <ItemsViewToggle />
        </div>

        {/* ★ここで検索・フィルタ・ソート・ページング全部やる */}
        <ItemsResultsSection items={items} view={view} />

        <ItemDetailModal itemId={effectiveItemId} />
      </div>
    </div>
  );
}
