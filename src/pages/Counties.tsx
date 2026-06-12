import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { counties, regionBlurbs, regions } from "../data/counties";
import { Icon } from "../components/Icon";

export function Counties() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return counties;
    return counties.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        c.seat.toLowerCase().includes(term),
    );
  }, [q]);

  const byRegion = useMemo(
    () =>
      regions
        .map((region) => ({
          region,
          items: filtered.filter((c) => c.region === region),
        }))
        .filter((g) => g.items.length > 0),
    [filtered],
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="max-w-2xl">
        <h1 className="font-display text-3xl font-semibold text-ocean-900 sm:text-4xl">
          Find help in your county
        </h1>
        <p className="mt-2 text-ocean-800/70">
          Florida's services aren't just statewide. Each of the{" "}
          {counties.length} counties runs local offices for health, property-tax
          savings, courts, and elections. Choose yours to see what's nearby.
        </p>
      </header>

      <div className="mt-6 max-w-md">
        <div className="flex items-center gap-2 rounded-2xl border border-sand-200 bg-white p-2 shadow-sm focus-within:border-ocean-300">
          <span className="pl-2 text-ocean-800/40">
            <Icon name="search" size={20} />
          </span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            type="search"
            aria-label="Search counties"
            placeholder="Search by county or city…"
            className="w-full bg-transparent px-1 py-1.5 text-base outline-none placeholder:text-ocean-800/40"
          />
        </div>
      </div>

      {byRegion.length === 0 ? (
        <p className="mt-12 text-center text-ocean-800/60">
          No counties match “{q}”.
        </p>
      ) : (
        <div className="mt-10 space-y-12">
          {byRegion.map(({ region, items }) => (
            <section key={region}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-xl font-semibold text-ocean-900">
                  {region}
                </h2>
                <p className="text-sm text-ocean-800/55">{regionBlurbs[region]}</p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {items.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/county/${c.slug}`}
                    className="group flex items-center justify-between gap-2 rounded-xl border border-sand-200 bg-white px-4 py-3 transition hover:-translate-y-0.5 hover:border-ocean-200 hover:shadow-sm"
                  >
                    <span>
                      <span className="block font-semibold text-ocean-900">
                        {c.name}
                      </span>
                      <span className="block text-xs text-ocean-800/55">
                        {c.seat}
                      </span>
                    </span>
                    <span className="text-ocean-300 transition group-hover:translate-x-0.5 group-hover:text-sun-500">
                      <Icon name="arrow-right" size={18} />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
