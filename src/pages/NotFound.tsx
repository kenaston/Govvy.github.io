import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";

export function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ocean-50 text-ocean-700">
        <Icon name="compass" size={28} />
      </span>
      <h1 className="mt-6 font-display text-3xl font-semibold text-ocean-900">
        We couldn't find that page
      </h1>
      <p className="mt-2 text-ocean-800/70">
        The page may have moved. Let's get you back to finding services.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-ocean-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-ocean-800"
        >
          Back home
        </Link>
        <Link
          to="/explore"
          className="rounded-xl border border-sand-200 bg-white px-5 py-3 text-sm font-semibold text-ocean-700 transition hover:border-ocean-300"
        >
          Explore services
        </Link>
      </div>
    </div>
  );
}
