import {
  createSearchParamsCache,
  parseAsArrayOf,
  parseAsInteger,
  parseAsString,
  parseAsStringEnum,
} from "nuqs/server";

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

export const searchParamsCache = createSearchParamsCache({
  q: parseAsString.withDefault(""),
  category: categoryParser,
  sort: sortParser,
  tab: tabParser,
  tags: parseAsArrayOf(parseAsString).withDefault([]),
  page: parseAsInteger.withDefault(1), // ← ここ絶対入っていること
  view: viewParser,
  itemId: parseAsString
    .withDefault("")
    .withOptions({ clearOnDefault: true }),
});

export type SearchParams = ReturnType<typeof searchParamsCache.parse>;
