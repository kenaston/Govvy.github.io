import { Link } from "react-router-dom";
import { Icon, type IconName } from "../components/Icon";
import { TipJar } from "../components/TipJar";

const steps: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "search",
    title: "Search or browse",
    body: "Look up a need in plain language, or browse by category like Saving Money, Health, or Disability Services.",
  },
  {
    icon: "grid",
    title: "Understand each program",
    body: "Every listing explains what the service does, who qualifies, and whether it's free — before you click out.",
  },
  {
    icon: "map-pin",
    title: "Go local",
    body: "Pick your county to find the local offices for health, property-tax savings, courts, and elections.",
  },
  {
    icon: "external",
    title: "Apply at the source",
    body: "Govvy links you straight to the official state, county, or state-affiliated website to take action.",
  },
];

export function About() {
  return (
    <div>
      <section className="bg-sunrise border-b border-sand-200">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-ocean-200 bg-white/70 px-3 py-1 text-xs font-semibold text-ocean-700">
            <Icon name="sun" size={14} /> About Govvy
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-ocean-900">
            Government works better when people can find it.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ocean-800/80">
            Florida taxpayers fund a remarkable range of programs — but they're
            scattered across dozens of agencies, acronyms, and websites. Govvy
            brings them together into one calm, searchable place so the help you
            already paid for is actually within reach.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="font-display text-2xl font-semibold text-ocean-900">
          How it works
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="flex gap-4 rounded-2xl border border-sand-200 bg-white p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ocean-50 text-ocean-700">
                <Icon name={s.icon} size={22} />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ocean-900">
                  <span className="text-ocean-800/40">{i + 1}. </span>
                  {s.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ocean-800/75">
                  {s.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-8">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-sand-200 bg-white p-6">
            <h3 className="font-display text-lg font-semibold text-ocean-900">
              How services are organized
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ocean-800/75">
              Each service is sorted by the kind of help it provides. Anything
              that lowers your costs — food assistance, homebuyer help, utility
              discounts, or tax breaks — is grouped under{" "}
              <Link
                to="/category/saving-money"
                className="font-semibold text-ocean-700 hover:underline"
              >
                Saving Money
              </Link>
              , and may also appear under more specific topics like Housing or
              Food. We also cover every Florida county's local offices.
            </p>
          </div>
          <div className="rounded-2xl border border-sand-200 bg-white p-6">
            <h3 className="font-display text-lg font-semibold text-ocean-900">
              A note on accuracy
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ocean-800/75">
              Govvy is an independent directory, not a government agency. We link
              to official sources, but programs, phone numbers, and eligibility
              rules change. Always confirm the details on the official site
              before applying, and never pay a fee to apply for a free program.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-8">
        <h2 className="font-display text-2xl font-semibold text-ocean-900">
          Support the project
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ocean-800/75">
          Govvy is built and maintained independently, with no ads or sponsors.
          If it helped you find something useful, you can chip in to help keep it
          online.
        </p>
        <TipJar variant="card" className="mt-6" />
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20">
        <div className="rounded-3xl bg-ocean-800 p-8 text-center text-white md:p-12">
          <h2 className="font-display text-2xl font-semibold">
            Ready to find what helps you?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-ocean-100/85">
            Start exploring services or jump straight to your county.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/explore"
              className="rounded-xl bg-sun-400 px-5 py-3 text-sm font-semibold text-sun-900 transition hover:bg-sun-300"
            >
              Explore services
            </Link>
            <Link
              to="/counties"
              className="rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Find your county
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
