// src/app/items/_components/ItemsViewToggle.tsx
"use client";

import { useQueryState, parseAsStringEnum } from "nuqs";

const viewParser = parseAsStringEnum(["grid", "list"] as const).withDefault(
  "grid",
);

export function ItemsViewToggle() {
  const [view, setView] = useQueryState("view", viewParser);

  return (
    <div className="flex gap-2 text-sm">
      <button
        onClick={() => setView("grid")}
        className={`px-2 py-1 border rounded ${
          view === "grid" ? "bg-black text-white" : "bg-white"
        }`}
      >
        グリッド
      </button>
      <button
        onClick={() => setView("list")}
        className={`px-2 py-1 border rounded ${
          view === "list" ? "bg-black text-white" : "bg-white"
        }`}
      >
        リスト
      </button>
    </div>
  );
}
