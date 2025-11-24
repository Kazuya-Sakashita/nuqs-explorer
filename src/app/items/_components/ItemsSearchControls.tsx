"use client";

import {
  useQueryStates,
  parseAsString,
  parseAsInteger,
  parseAsArrayOf,
  parseAsStringEnum,
} from "nuqs";

type Category = "all" | "frontend" | "backend" | "tooling";
type Sort = "latest" | "popular";
type Tab = "all" | "favorites";

const categoryParser = parseAsStringEnum(["all", "frontend", "backend", "tooling"] as const)
  .withDefault("all");

const sortParser = parseAsStringEnum(["latest", "popular"] as const)
  .withDefault("latest");

const tabParser = parseAsStringEnum(["all", "favorites"] as const)
  .withDefault("all");

const qParser = parseAsString.withDefault("");
const tagsParser = parseAsArrayOf(parseAsString).withDefault([]);
const pageParser = parseAsInteger.withDefault(1);

export function ItemsSearchControls() {
  const [query, setQuery] = useQueryStates({
    q: qParser,
    category: categoryParser,
    sort: sortParser,
    tab: tabParser,
    tags: tagsParser,
    page: pageParser,
  });

  const handleKeywordChange = (value: string) => {
    setQuery({ q: value, page: 1 });
  };

  const handleCategoryChange = (value: Category) => {
    setQuery({ category: value, page: 1 });
  };

  const handleSortChange = (value: Sort) => {
    setQuery({ sort: value });
  };

  const handleTabChange = (value: Tab) => {
    setQuery({ tab: value, page: 1 });
  };

  const handleTagToggle = (tag: string) => {
    const next = query.tags.includes(tag)
      ? query.tags.filter((t) => t !== tag)
      : [...query.tags, tag];

    setQuery({ tags: next, page: 1 });
  };

  return (
    <div className="space-y-3 border rounded p-4 bg-white shadow-sm border-slate-200 text-slate-900">
      <div>
        <input
          className="border rounded px-3 py-2 w-full bg-white text-slate-900 border-s
late-300 placeholder-slate-400"
          placeholder="キーワード検索"
          value={query.q}
          onChange={(e) => handleKeywordChange(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap gap-2 text-sm">
        <select
          value={query.category}
          onChange={(e) =>
            handleCategoryChange(e.target.value as Category)
          }
          className="border rounded px-2 py-1 bg-white text-slate-900 border-slate-300"
        >
          <option value="all">すべて</option>
          <option value="frontend">フロントエンド</option>
          <option value="backend">バックエンド</option>
          <option value="tooling">ツール</option>
        </select>

        <select
          value={query.sort}
          onChange={(e) =>
            handleSortChange(e.target.value as Sort)
          }
          className="border rounded px-2 py-1 bg-white text-slate-900 border-slate-300"
        >
          <option value="latest">新着順</option>
          <option value="popular">人気順</option>
        </select>

        <div className="flex gap-1">
          {(["all", "favorites"] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`px-3 py-1 rounded border text-xs md:text-sm ${
                query.tab === tab
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-800 border-slate-300"
              }`}
            >
              {tab === "all" ? "全件" : "お気に入り"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 flex-wrap text-xs">
        {["react", "nextjs", "nuqs"].map((tag) => {
          const active = query.tags.includes(tag);
          return (
            <button
              key={tag}
              onClick={() => handleTagToggle(tag)}
              className={`px-2 py-1 rounded border ${
                active
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-800 border-slate-300"
              }`}
            >
              #{tag}
            </button>
          );
        })}
      </div>
    </div>
  );
}
