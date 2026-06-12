import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { categories, categoryMap } from "../data/categories";
import { resources } from "../data/resources";
import { counties } from "../data/counties";
import type { CategoryId } from "../data/types";
import { CategoryCard } from "../components/CategoryCard";
import { ResourceCard } from "../components/ResourceCard";
import { Icon } from "../components/Icon";

function useCategoryCounts() {
  return useMemo(() => {
    const counts = {} as Record<CategoryId, number>;
    for (const cat of categories) counts[cat.id] = 0;
    for (const r of resources)
      for (const c of r.categories) counts[c] = (counts[c] ?? 0) + 1;
    return counts;
  }, []);
}

export function Home() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const counts = useCategoryCounts();

  const featured = resources.filter((r) => r.featured).slice(0, 6);
  const savingMoney = resources
    .filter((r) => r.categories.includes("saving-money"))
    .slice(0, 6);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    navigate(q.trim() ? `/explore?q=${encodeURIComponent(q.trim())}` : "/explore");
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-sunrise">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-ocean-200 bg-white/70 px-3 py-1 text-xs font-semibold text-ocean-700">
              <Icon name="map-pin" size={14} /> Built for Florida taxpayers
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ocean-900 sm:text-5xl md:text-6xl">
              The help you've already
              <span className="block text-sun-600">paid for.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ocean-800/80">
              Florida funds hundreds of programs and services for its residents —
              from free phones and food assistance to homebuyer help and tax
              breaks. Govvy gathers them in one place so you can actually find
              and use them.
            </p>

            <form onSubmit={submit} className="mx-auto mt-8 max-w-xl" role="search">
              <div className="flex items-center gap-2 rounded-2xl border border-sand-200 bg-white p-2 shadow-sm focus-within:border-ocean-300">
                <span className="pl-2 text-ocean-800/40">
                  <Icon name="search" size={20} />
                </span>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  type="search"
                  aria-label="Search for a service or benefit"
                  placeholder="Try “food”, “free phone”, “home buying”…"
                  className="w-full bg-transparent px-1 py-2 text-base outline-none placeholder:text-ocean-800/40"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-ocean-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ocean-800"
                >
                  Search
                </button>
              </div>
            </form>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
              <span className="text-ocean-800/50">Popular:</span>
              {[
                { label: "Food assistance", id: "food" },
                { label: "Saving money", id: "saving-money" },
                { label: "Disability", id: "disability" },
                { label: "Seniors", id: "seniors" },
              ].map((c) => (
                <Link
                  key={c.id}
                  to={`/category/${c.id}`}
                  className="rounded-full border border-sand-200 bg-white px-3 py-1 font-medium text-ocean-700 transition hover:border-ocean-300 hover:text-ocean-900"
                >
                  {c.label}
                </Link>
              ))}
            </div>
          </div>

          <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-4">
            {[
              { n: `${resources.length}+`, l: "Statewide services" },
              { n: categories.length, l: "Categories" },
              { n: counties.length, l: "Counties covered" },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-2xl border border-sand-200 bg-white/80 px-4 py-5 text-center"
              >
                <dt className="font-display text-3xl font-semibold text-ocean-800">
                  {s.n}
                </dt>
                <dd className="mt-1 text-xs font-medium text-ocean-800/60 sm:text-sm">
                  {s.l}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ocean-900 sm:text-3xl">
              Find help by what you need
            </h2>
            <p className="mt-2 max-w-2xl text-ocean-800/70">
              Every service is sorted into clear categories. Looking to stretch
              your budget? Start with{" "}
              <Link
                to="/category/saving-money"
                className="font-semibold text-ocean-700 underline-offset-2 hover:underline"
              >
                Saving Money
              </Link>
              .
            </p>
          </div>
          <Link
            to="/categories"
            className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-ocean-700 hover:text-sun-600 sm:inline-flex"
          >
            All categories <Icon name="arrow-right" size={16} />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.slice(0, 9).map((cat) => (
            <CategoryCard key={cat.id} category={cat} count={counts[cat.id]} />
          ))}
        </div>
        <div className="mt-6 text-center sm:hidden">
          <Link
            to="/categories"
            className="inline-flex items-center gap-1 text-sm font-semibold text-ocean-700"
          >
            See all {categories.length} categories <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </section>

      {/* Saving money spotlight */}
      <section className="bg-palm-500/5">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex items-center gap-3">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-xl"
              style={{
                backgroundColor: `${categoryMap["saving-money"].accent}1a`,
                color: categoryMap["saving-money"].accent,
              }}
            >
              <Icon name="savings" size={24} />
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold text-ocean-900 sm:text-3xl">
                Keep more of your money
              </h2>
              <p className="text-ocean-800/70">
                Programs that lower your bills and put cash back in your pocket.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {savingMoney.map((r) => (
              <ResourceCard key={r.id} resource={r} />
            ))}
          </div>
          <div className="mt-8">
            <Link
              to="/category/saving-money"
              className="inline-flex items-center gap-2 rounded-xl bg-palm-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-palm-500"
            >
              See all money-saving programs <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-ocean-900 sm:text-3xl">
            Services Floridians use most
          </h2>
          <Link
            to="/explore"
            className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-ocean-700 hover:text-sun-600 sm:inline-flex"
          >
            Explore everything <Icon name="arrow-right" size={16} />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </div>
      </section>

      {/* County CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="overflow-hidden rounded-3xl bg-ocean-800 text-white">
          <div className="grid items-center gap-8 p-8 md:grid-cols-2 md:p-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                <Icon name="map-pin" size={14} /> Local to you
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight">
                Help doesn't stop at the state line.
              </h2>
              <p className="mt-3 max-w-md text-ocean-100/85">
                Each of Florida's 67 counties runs its own health department,
                property appraiser, tax collector, and more. Pick your county to
                see the local offices and savings near you.
              </p>
              <Link
                to="/counties"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sun-400 px-5 py-3 text-sm font-semibold text-sun-900 transition hover:bg-sun-300"
              >
                Find your county <Icon name="arrow-right" size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {counties
                .filter((c) => c.website)
                .slice(0, 9)
                .map((c) => (
                  <Link
                    key={c.slug}
                    to={`/county/${c.slug}`}
                    className="rounded-xl bg-white/10 px-3 py-2.5 text-sm font-medium transition hover:bg-white/20"
                  >
                    {c.name}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
