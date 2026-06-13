import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { categories } from "../data/categories";
import { resources } from "../data/resources";
import type { CategoryId } from "../data/types";
import { rankResources, searchResources } from "../lib/search";
import { ResourceCard } from "../components/ResourceCard";
import { Icon } from "../components/Icon";

export function Explore() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const activeCat = (params.get("cat") as CategoryId | null) ?? "all";
  const freeOnly = params.get("free") === "1";
  const [input, setInput] = useState(query);

  function update(next: Record<string, string | null>) {
    const p = new URLSearchParams(params);
    for (const [k, v] of Object.entries(next)) {
      if (v === null || v === "" || v === "all") p.delete(k);
      else p.set(k, v);
    }
    setParams(p, { replace: true });
  }

  const results = useMemo(() => {
    let r = searchResources(resources, query, activeCat);
    if (freeOnly) r = r.filter((x) => x.free);
    return rankResources(r, query);
  }, [query, activeCat, freeOnly]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    update({ q: input.trim() || null });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="max-w-2xl">
        <h1 className="font-display text-3xl font-semibold text-ocean-900 sm:text-4xl">
          Explore every service
        </h1>
        <p className="mt-2 text-ocean-800/70">
          Search and filter all {resources.length} statewide programs available
          to Florida taxpayers.
        </p>
      </header>

      <form onSubmit={submit} className="mt-6" role="search">
        <div className="flex items-center gap-2 rounded-2xl border border-sand-200 bg-white p-2 shadow-sm focus-within:border-ocean-300">
          <span className="pl-2 text-ocean-800/40">
            <Icon name="search" size={20} />
          </span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="search"
            aria-label="Search services"
            placeholder="Search by name, need, or keyword…"
            className="w-full bg-transparent px-1 py-2 text-base outline-none placeholder:text-ocean-800/40"
          />
          {input && (
            <button
              type="button"
              onClick={() => {
                setInput("");
                update({ q: null });
              }}
              className="rounded-lg p-1.5 text-ocean-800/50 hover:bg-sand-50"
              aria-label="Clear search"
            >
              <Icon name="close" size={18} />
            </button>
          )}
          <button
            type="submit"
            className="shrink-0 rounded-xl bg-ocean-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ocean-800"
          >
            Search
          </button>
        </div>
      </form>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <button
          onClick={() => update({ cat: null })}
          className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
            activeCat === "all"
              ? "bg-ocean-700 text-white"
              : "border border-sand-200 bg-white text-ocean-800/80 hover:border-ocean-300"
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => update({ cat: c.id })}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
              activeCat === c.id
                ? "text-white"
                : "border border-sand-200 bg-white text-ocean-800/80 hover:border-ocean-300"
            }`}
            style={
              activeCat === c.id ? { backgroundColor: c.accent } : undefined
            }
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ocean-800/60">
          {results.length} {results.length === 1 ? "result" : "results"}
          {query && (
            <>
              {" "}
              for <span className="font-semibold text-ocean-800">“{query}”</span>
            </>
          )}
        </p>
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-ocean-800/80">
          <input
            type="checkbox"
            checked={freeOnly}
            onChange={(e) => update({ free: e.target.checked ? "1" : null })}
            className="h-4 w-4 rounded border-sand-200 accent-palm-600"
          />
          Free services only
        </label>
      </div>

      {results.length > 0 ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-dashed border-sand-200 bg-white py-16 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sand-50 text-ocean-800/40">
            <Icon name="search" size={24} />
          </span>
          <p className="mt-4 font-display text-lg font-semibold text-ocean-900">
            No services match your search
          </p>
          <p className="mt-1 text-sm text-ocean-800/60">
            Try a different keyword or clear your filters.
          </p>
          <button
            onClick={() => {
              setInput("");
              setParams({}, { replace: true });
            }}
            className="mt-5 rounded-xl border border-sand-200 bg-white px-4 py-2 text-sm font-semibold text-ocean-700 hover:border-ocean-300"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
