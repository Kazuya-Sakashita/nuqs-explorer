"use client";

import { useQueryState, parseAsString } from "nuqs";
import { useMemo } from "react";
import { allItems, type Item } from "@/lib/mockData";

type Props = {
  itemId: string | null;
};

export function ItemDetailModal({ itemId }: Props) {
  const initialId = itemId ?? "";

  const [id, setId] = useQueryState(
    "itemId",
    parseAsString
      .withDefault(initialId)
      .withOptions({ clearOnDefault: true }),
  );

  const effectiveId: string | null = id || null;

  const item = useMemo(() => {
    if (!effectiveId) return null;
    return allItems.find((i: Item) => i.id === effectiveId) ?? null;
  }, [effectiveId]);

  const close = () => setId(null);

  if (!effectiveId || !item) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded p-4 max-w-md w-full shadow-lg border border-slate-200 text-slate-900">
        <h2 className="text-lg font-bold mb-2">{item.title}</h2>

        <div className="text-xs text-slate-600 mb-2">
          {item.category} ・ {new Date(item.createdAt).toLocaleString()}
        </div>

        <p className="text-sm text-slate-800 mb-3">
          {item.description}
        </p>

        <div className="flex gap-1 flex-wrap mb-3 text-xs">
          {item.tags.map((tag: string) => (
            <span
              key={tag}
              className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="text-xs text-slate-700 mb-4">
          ⭐ {item.favorites}
        </div>

        <button
          onClick={close}
          className="px-3 py-1 border rounded bg-slate-100 text-slate-800 border-slate-300 text-sm hover:bg-slate-200"
        >
          閉じる
        </button>
      </div>
    </div>
  );
}
