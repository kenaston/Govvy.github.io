import { Link, useParams } from "react-router-dom";
import { countyBySlug, localResourcesFor } from "../data/counties";
import { categoryMap } from "../data/categories";
import { resources } from "../data/resources";
import type { LocalResource } from "../data/types";
import { Icon, type IconName } from "../components/Icon";
import { ResourceCard } from "../components/ResourceCard";
import { CategoryBadge } from "../components/CategoryBadge";
import { NotFound } from "./NotFound";

function LocalCard({ item }: { item: LocalResource }) {
  const primary = categoryMap[item.categories[0]];
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-sand-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-ocean-200 hover:shadow-md">
      <div className="mb-3 flex items-center justify-between">
        <span
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${primary.accent}1a`, color: primary.accent }}
        >
          <Icon name={primary.icon as IconName} size={22} />
        </span>
        {item.direct ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-palm-500/12 px-2 py-0.5 text-[11px] font-bold text-palm-600">
            <Icon name="map-pin" size={12} /> County site
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-ocean-50 px-2 py-0.5 text-[11px] font-bold text-ocean-700">
            <Icon name="compass" size={12} /> Directory
          </span>
        )}
      </div>
      <h3 className="font-display text-lg font-semibold leading-snug text-ocean-900">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="after:absolute after:inset-0 after:content-['']"
        >
          {item.name}
        </a>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ocean-800/80">
        {item.summary}
      </p>
      <div className="mt-4 flex items-center justify-between border-t border-sand-100 pt-3">
        <div className="flex flex-wrap gap-1.5">
          {item.categories.slice(0, 2).map((c) => (
            <CategoryBadge key={c} id={c} />
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-ocean-700 transition group-hover:text-sun-600">
          Visit <Icon name="external" size={15} />
        </span>
      </div>
    </article>
  );
}

export function CountyPage() {
  const { slug } = useParams<{ slug: string }>();
  const county = slug ? countyBySlug(slug) : undefined;

  if (!county) return <NotFound />;

  const local = localResourcesFor(county);
  const statewideHighlights = resources.filter((r) => r.featured).slice(0, 6);

  return (
    <div>
      <section className="bg-sunrise border-b border-sand-200">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <nav className="mb-5 text-sm text-ocean-800/60">
            <Link to="/counties" className="hover:text-ocean-900">
              Counties
            </Link>
            <span className="px-2">/</span>
            <span className="text-ocean-800">{county.region}</span>
          </nav>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ocean-700 text-white">
                <Icon name="map-pin" size={28} />
              </span>
              <div>
                <h1 className="font-display text-3xl font-semibold text-ocean-900 sm:text-4xl">
                  {county.name} County
                </h1>
                <p className="mt-1 text-ocean-800/75">
                  County seat: {county.seat} · {county.region} Florida
                </p>
              </div>
            </div>
            {county.website && (
              <a
                href={county.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-ocean-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ocean-800"
              >
                Official county website <Icon name="external" size={16} />
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-display text-2xl font-semibold text-ocean-900">
          Local offices &amp; services
        </h2>
        <p className="mt-2 max-w-2xl text-ocean-800/70">
          Local government offices serving {county.name} County. Links marked{" "}
          <span className="font-semibold text-palm-600">County site</span> go
          straight to the county; <span className="font-semibold text-ocean-700">
            Directory
          </span>{" "}
          links open the official statewide list where you select {county.name}.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {local.map((item) => (
            <LocalCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      <section className="bg-palm-500/5 border-t border-sand-200">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ocean-900">
                Statewide programs you can use here
              </h2>
              <p className="mt-2 max-w-2xl text-ocean-800/70">
                Every statewide service is available to {county.name} County
                residents too. Here are a few of the most used.
              </p>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1 text-sm font-semibold text-ocean-700 hover:text-sun-600"
            >
              Explore all services <Icon name="arrow-right" size={16} />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {statewideHighlights.map((r) => (
              <ResourceCard key={r.id} resource={r} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
