import type { Item } from "@/lib/mockData";

type Props = {
  items: Item[];
  view: "grid" | "list";
};

export function ItemsList({ items, view }: Props) {
  if (items.length === 0) {
    return (
      <div className="border rounded p-4 text-center text-sm border-slate-200 text-slate-700 bg-white/90">
        該当するアイテムがありません。
      </div>
    );
  }

  if (view === "grid") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {items.map((item) => (
        <ItemRow key={item.id} item={item} />
      ))}
    </div>
  );
}

function ItemCard({ item }: { item: Item }) {
  return (
    <a
      href={`/items?itemId=${item.id}`}
      className="block border rounded px-4 py-3 bg-white shadow-sm hover:shadow-md transition border-slate-200 text-slate-900"
    >
      <div className="text-xs font-medium text-slate-600 mb-1">
        {item.category} ・ {new Date(item.createdAt).toLocaleDateString()}
      </div>
      <h2 className="text-base font-semibold text-slate-900 mb-1">
        {item.title}
      </h2>
      <p className="text-sm leading-relaxed text-slate-800 mb-2 line-clamp-2">
        {item.description}
      </p>
      <div className="flex justify-between items-center text-xs">
        <div className="flex gap-1 flex-wrap">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800"
            >
              #{tag}
            </span>
          ))}
        </div>
        <span className="text-sm font-medium text-slate-700">
          ⭐ {item.favorites}
        </span>
      </div>
    </a>
  );
}

function ItemRow({ item }: { item: Item }) {
  return (
    <a
      href={`/items?itemId=${item.id}`}
      className="flex justify-between items-center border rounded px-4 py-3 bg-white hover:bg-slate-50 transition border-slate-200 text-slate-900"
    >
      <div className="min-w-0 pr-3">
        <div className="text-xs font-medium text-slate-600">
          {item.category} ・ {new Date(item.createdAt).toLocaleDateString()}
        </div>
        <div className="text-base font-semibold text-slate-900">
          {item.title}
        </div>
        <div className="text-sm text-slate-800 line-clamp-1">
          {item.description}
        </div>
      </div>
      <div className="text-xs text-slate-600 flex flex-col items-end gap-1">
        <span className="text-sm font-medium">⭐ {item.favorites}</span>
        <div className="flex gap-1 flex-wrap justify-end">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-1 rounded bg-slate-100 text-slate-800"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
