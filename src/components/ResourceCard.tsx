import { categoryMap } from "../data/categories";
import type { Resource } from "../data/types";
import { CategoryBadge } from "./CategoryBadge";
import { Icon, type IconName } from "./Icon";

export function ResourceCard({ resource }: { resource: Resource }) {
  const primary = categoryMap[resource.categories[0]];

  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-sand-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-ocean-200 hover:shadow-md">
      <div className="mb-3 flex items-start justify-between gap-3">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${primary.accent}1a`, color: primary.accent }}
        >
          <Icon name={primary.icon as IconName} size={22} />
        </span>
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          {resource.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-sun-100 px-2 py-0.5 text-[11px] font-bold text-sun-700">
              <Icon name="sparkle" size={12} /> Popular
            </span>
          )}
          {resource.free && (
            <span className="inline-flex items-center gap-1 rounded-full bg-palm-500/12 px-2 py-0.5 text-[11px] font-bold text-palm-600">
              <Icon name="check" size={12} /> Free
            </span>
          )}
        </div>
      </div>

      <h3 className="font-display text-lg font-semibold leading-snug text-ocean-900">
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          {resource.name}
        </a>
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-ocean-800/80">
        {resource.summary}
      </p>

      {resource.eligibility && (
        <p className="mt-3 rounded-lg bg-sand-50 px-3 py-2 text-xs text-ocean-800/75">
          <span className="font-semibold text-ocean-800">Who qualifies: </span>
          {resource.eligibility}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {resource.categories.slice(0, 3).map((c) => (
          <CategoryBadge key={c} id={c} asLink />
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-sand-100 pt-3 text-sm">
        <span className="truncate text-xs text-ocean-800/60">{resource.agency}</span>
        <div className="relative z-10 flex items-center gap-3">
          {resource.phone && (
            <a
              href={`tel:${resource.phone.replace(/[^0-9]/g, "")}`}
              className="inline-flex items-center gap-1 text-ocean-600 hover:text-ocean-800"
              title={`Call ${resource.phone}`}
            >
              <Icon name="phone" size={15} />
              <span className="hidden sm:inline">{resource.phone}</span>
            </a>
          )}
          <span className="inline-flex items-center gap-1 font-semibold text-ocean-700 transition group-hover:text-sun-600">
            Visit <Icon name="external" size={15} />
          </span>
        </div>
      </div>
    </article>
  );
}
