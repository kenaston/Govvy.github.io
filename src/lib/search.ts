import type { CategoryId, Resource } from "../data/types";

export function searchResources(
  items: Resource[],
  query: string,
  category: CategoryId | "all",
): Resource[] {
  const q = query.trim().toLowerCase();
  const terms = q.split(/\s+/).filter(Boolean);

  return items.filter((r) => {
    if (category !== "all" && !r.categories.includes(category)) return false;
    if (terms.length === 0) return true;

    const haystack = [
      r.name,
      r.summary,
      r.description,
      r.agency,
      ...(r.keywords ?? []),
      ...r.categories,
    ]
      .join(" ")
      .toLowerCase();

    return terms.every((t) => haystack.includes(t));
  });
}

/** Stable, light scoring so featured + relevant items surface first. */
export function rankResources(items: Resource[], query: string): Resource[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return [...items].sort(
      (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false),
    );
  }
  const score = (r: Resource) => {
    let s = 0;
    if (r.name.toLowerCase().includes(q)) s += 5;
    if (r.summary.toLowerCase().includes(q)) s += 2;
    if (r.featured) s += 1;
    return s;
  };
  return [...items].sort((a, b) => score(b) - score(a));
}
