import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { categories, categoryMap } from "../data/categories";
import { resources } from "../data/resources";
import type { CategoryId } from "../data/types";
import { rankResources } from "../lib/search";
import { ResourceCard } from "../components/ResourceCard";
import { Icon, type IconName } from "../components/Icon";
import { NotFound } from "./NotFound";

export function CategoryPage() {
  const { id } = useParams<{ id: string }>();
  const category = id ? categoryMap[id as CategoryId] : undefined;

  const items = useMemo(() => {
    if (!category) return [];
    return rankResources(
      resources.filter((r) => r.categories.includes(category.id)),
      "",
    );
  }, [category]);

  if (!category) return <NotFound />;

  const related = categories
    .filter((c) => c.id !== category.id)
    .filter((c) =>
      resources.some(
        (r) =>
          r.categories.includes(category.id) && r.categories.includes(c.id),
      ),
    )
    .slice(0, 6);

  return (
    <div>
      <section
        className="border-b border-sand-200"
        style={{ backgroundColor: `${category.accent}0f` }}
      >
        <div className="mx-auto max-w-6xl px-4 py-12">
          <nav className="mb-5 text-sm text-ocean-800/60">
            <Link to="/categories" className="hover:text-ocean-900">
              Categories
            </Link>
            <span className="px-2">/</span>
            <span className="text-ocean-800">{category.name}</span>
          </nav>
          <div className="flex items-start gap-4">
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
              style={{ backgroundColor: `${category.accent}26`, color: category.accent }}
            >
              <Icon name={category.icon as IconName} size={28} />
            </span>
            <div>
              <h1 className="font-display text-3xl font-semibold text-ocean-900 sm:text-4xl">
                {category.name}
              </h1>
              <p className="mt-2 max-w-2xl text-ocean-800/75">
                {category.description}
              </p>
              <p className="mt-3 text-sm font-medium text-ocean-800/60">
                {items.length} {items.length === 1 ? "service" : "services"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </div>

        {related.length > 0 && (
          <div className="mt-14 border-t border-sand-200 pt-8">
            <h2 className="font-display text-lg font-semibold text-ocean-900">
              Related categories
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {related.map((c) => (
                <Link
                  key={c.id}
                  to={`/category/${c.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-sand-200 bg-white px-3.5 py-1.5 text-sm font-medium text-ocean-800/80 transition hover:border-ocean-300"
                >
                  <span style={{ color: c.accent }}>
                    <Icon name={c.icon as IconName} size={16} />
                  </span>
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
