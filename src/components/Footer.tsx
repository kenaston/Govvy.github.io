import { Link } from "react-router-dom";
import { Icon } from "./Icon";
import { TipJar } from "./TipJar";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-sand-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ocean-700 text-sun-300">
                <Icon name="sun" size={20} />
              </span>
              <span className="font-display text-xl font-semibold text-ocean-900">
                Govvy
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ocean-800/70">
              A friendly front door to the government programs, benefits, and
              services available to Florida taxpayers — organized so you can find
              what helps you, faster.
            </p>
            <TipJar variant="compact" className="mt-6" />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ocean-900">Explore</h3>
            <ul className="mt-3 space-y-2 text-sm text-ocean-800/70">
              <li>
                <Link className="hover:text-ocean-900" to="/explore">
                  All services
                </Link>
              </li>
              <li>
                <Link className="hover:text-ocean-900" to="/categories">
                  Browse by category
                </Link>
              </li>
              <li>
                <Link className="hover:text-ocean-900" to="/counties">
                  Find your county
                </Link>
              </li>
              <li>
                <Link className="hover:text-ocean-900" to="/about">
                  About Govvy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ocean-900">Need help now?</h3>
            <ul className="mt-3 space-y-2 text-sm text-ocean-800/70">
              <li>
                <a className="hover:text-ocean-900" href="tel:211">
                  Dial 2-1-1 · Community help line
                </a>
              </li>
              <li>
                <a className="hover:text-ocean-900" href="tel:988">
                  Dial 988 · Crisis &amp; mental health
                </a>
              </li>
              <li>
                <a className="hover:text-ocean-900" href="tel:711">
                  Dial 711 · Florida Relay
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-sand-100 pt-6 text-xs leading-relaxed text-ocean-800/55">
          <p>
            Govvy is an independent resource directory and is not a government
            agency. Program details and eligibility are set by the responsible
            agencies and can change — always confirm on the official site. Links
            point to official state, county, and state-affiliated resources.
          </p>
          <p className="mt-2">
            In an emergency, call <strong>911</strong>.
          </p>
        </div>
      </div>
    </footer>
  );
}
