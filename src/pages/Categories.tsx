import { useMemo } from "react";
import { categories } from "../data/categories";
import { resources } from "../data/resources";
import type { CategoryId } from "../data/types";
import { CategoryCard } from "../components/CategoryCard";

export function Categories() {
  const counts = useMemo(() => {
    const c = {} as Record<CategoryId, number>;
    for (const cat of categories) c[cat.id] = 0;
    for (const r of resources) for (const id of r.categories) c[id] += 1;
    return c;
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="max-w-2xl">
        <h1 className="font-display text-3xl font-semibold text-ocean-900 sm:text-4xl">
          Browse by category
        </h1>
        <p className="mt-2 text-ocean-800/70">
          Pick a topic to see the programs and services that fit your situation.
          Many services appear in more than one category.
        </p>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <CategoryCard key={cat.id} category={cat} count={counts[cat.id]} />
        ))}
      </div>
    </div>
  );
}
