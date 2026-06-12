import { Link } from "react-router-dom";
import type { Category } from "../data/types";
import { Icon, type IconName } from "./Icon";

export function CategoryCard({
  category,
  count,
}: {
  category: Category;
  count?: number;
}) {
  return (
    <Link
      to={`/category/${category.id}`}
      className="group flex flex-col rounded-2xl border border-sand-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <span
        className="flex h-12 w-12 items-center justify-center rounded-xl transition group-hover:scale-105"
        style={{ backgroundColor: `${category.accent}1a`, color: category.accent }}
      >
        <Icon name={category.icon as IconName} size={24} />
      </span>
      <h3 className="mt-4 font-display text-lg font-semibold text-ocean-900">
        {category.name}
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-ocean-800/70">
        {category.tagline}
      </p>
      <div className="mt-4 flex items-center justify-between text-sm">
        {typeof count === "number" && (
          <span className="text-xs font-medium text-ocean-800/50">
            {count} {count === 1 ? "service" : "services"}
          </span>
        )}
        <span className="ml-auto inline-flex items-center gap-1 font-semibold text-ocean-700 transition group-hover:gap-2 group-hover:text-sun-600">
          Browse <Icon name="arrow-right" size={16} />
        </span>
      </div>
    </Link>
  );
}
