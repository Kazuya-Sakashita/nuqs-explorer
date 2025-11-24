"use client";

import { useQueryState, parseAsInteger } from "nuqs";

const pageParser = parseAsInteger.withDefault(1);

type Props = {
  currentPage: number;
  totalPages: number;
};

export default function Pagination({ currentPage, totalPages }: Props) {
  const [, setPage] = useQueryState("page", pageParser);

  if (totalPages <= 1) return null;

  const go = (page: number) => {
    const safe = Math.min(Math.max(page, 1), totalPages);
    setPage(safe); // ← ここで URL の page= を更新
  };

  return (
    <div className="flex justify-center items-center gap-2 text-sm mt-4 text-slate-800">
      <button
        onClick={() => go(currentPage - 1)}
        disabled={currentPage <= 1}
        className="px-2 py-1 border rounded border-slate-300 bg-white text-slate-800 disabled:opacity-50 hover:bg-slate-50"
      >
        前へ
      </button>
      <span>
        {currentPage} / {totalPages}
      </span>
      <button
        onClick={() => go(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className="px-2 py-1 border rounded border-slate-300 bg-white text-slate-800 disabled:opacity-50 hover:bg-slate-50"
      >
        次へ
      </button>
    </div>
  );
}
