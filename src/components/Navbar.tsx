import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Icon } from "./Icon";

const links = [
  { to: "/explore", label: "Explore" },
  { to: "/categories", label: "Categories" },
  { to: "/counties", label: "Counties" },
  { to: "/about", label: "About" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const q = String(data.get("q") ?? "").trim();
    navigate(q ? `/explore?q=${encodeURIComponent(q)}` : "/explore");
    setOpen(false);
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-ocean-50 text-ocean-800"
        : "text-ocean-800/70 hover:bg-sand-50 hover:text-ocean-900"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-sand-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ocean-700 text-sun-300">
            <Icon name="sun" size={20} />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-ocean-900">
            Govvy
          </span>
          <span className="hidden text-xs font-medium text-ocean-800/50 sm:inline">
            Florida
          </span>
        </Link>

        <nav className="ml-2 hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <form
          onSubmit={handleSearch}
          className="ml-auto hidden items-center lg:flex"
          role="search"
        >
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ocean-800/40">
              <Icon name="search" size={16} />
            </span>
            <input
              name="q"
              type="search"
              placeholder="Search services…"
              aria-label="Search services"
              className="w-56 rounded-full border border-sand-200 bg-sand-50 py-2 pl-9 pr-3 text-sm outline-none transition focus:w-64 focus:border-ocean-300 focus:bg-white"
            />
          </div>
        </form>

        <button
          type="button"
          className="ml-auto inline-flex items-center justify-center rounded-lg p-2 text-ocean-800 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={24} />
        </button>
      </div>

      {open && (
        <div className="border-t border-sand-200 bg-white px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <form onSubmit={handleSearch} className="mt-3" role="search">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ocean-800/40">
                <Icon name="search" size={16} />
              </span>
              <input
                name="q"
                type="search"
                placeholder="Search services…"
                aria-label="Search services"
                className="w-full rounded-full border border-sand-200 bg-sand-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-ocean-300 focus:bg-white"
              />
            </div>
          </form>
        </div>
      )}
    </header>
  );
}
