import { pricingPlans } from "../data";
import { Eyebrow, Reveal, ArrowUpRight, Star } from "./ui";
import { cn } from "../utils/cn";

export function Pricing() {
  return (
    <section id="pricing" className="relative bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* header */}
        <div className="mb-14 flex flex-col gap-8 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <Eyebrow num="05">Pricing</Eyebrow>
            </Reveal>
            <h2 className="mt-6 font-display font-extrabold uppercase leading-[0.9] tracking-tight">
              <Reveal delay={0.05}>
                <span className="block text-4xl sm:text-5xl md:text-6xl xl:text-8xl">
                  Clear pricing.
                </span>
              </Reveal>
              <Reveal delay={0.15}>
                <span className="block text-4xl text-stroke-ink sm:text-5xl md:text-6xl xl:text-8xl">
                  Zero surprises.
                </span>
              </Reveal>
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-xs text-sm leading-relaxed text-smoke">
              Five ways to work with Click Creation. Pick a package, or tell us
              what you're dreaming up and we'll shape a custom quote.
            </p>
          </Reveal>
        </div>

        {/* packages */}
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.07} className="h-full">
              <article
                className={cn(
                  "group relative flex h-full flex-col border p-6 transition-all duration-300 hover:-translate-y-2",
                  plan.featured
                    ? "border-ink bg-ink text-bone shadow-[8px_8px_0_#f13a17]"
                    : "border-ink/15 bg-bone hover:border-ink hover:shadow-[8px_8px_0_#16150f]"
                )}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-5 bg-verm px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-bone">
                    Most popular
                  </span>
                )}

                <div className="flex items-start justify-between">
                  <span
                    className={cn(
                      "text-xs tabular-nums",
                      plan.featured ? "text-vermlt" : "text-ink/40"
                    )}
                  >
                    0{i + 1}
                  </span>
                  <Star
                    className={cn(
                      "h-4 w-4 transition-transform duration-500 group-hover:rotate-180",
                      plan.featured ? "text-vermlt" : "text-ink/30"
                    )}
                  />
                </div>

                <h3 className="mt-5 font-display text-2xl font-extrabold uppercase tracking-tight">
                  {plan.name}
                </h3>
                <p
                  className={cn(
                    "mt-2 text-sm leading-relaxed",
                    plan.featured ? "text-bone/65" : "text-smoke"
                  )}
                >
                  {plan.tagline}
                </p>

                <p className="mt-7 font-display text-[2.2rem] font-extrabold tracking-tight md:text-[2.4rem]">
                  {plan.price}
                </p>
                <span
                  className={cn(
                    "mt-1 text-[10px] uppercase tracking-[0.22em]",
                    plan.featured ? "text-bone/45" : "text-smoke"
                  )}
                >
                  {plan.price === "Custom" ? "tailored quote" : "one-time project"}
                </span>

                <ul className="mt-7 flex-1 space-y-2 border-t border-current/15 pt-7">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={cn(
                          "mt-0.5 shrink-0 font-bold",
                          plan.featured ? "text-vermlt" : "text-cobalt"
                        )}
                      >
                        ✦
                      </span>
                      <span className={plan.featured ? "text-bone/85" : "text-ink/75"}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "group/btn mt-8 inline-flex items-center justify-center gap-2 px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-300",
                    plan.featured
                      ? "bg-verm text-bone hover:bg-bone hover:text-ink"
                      : "bg-ink text-bone hover:bg-verm"
                  )}
                >
                  {plan.cta}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-10 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.25em] text-smoke">
            <Star className="h-3 w-3 text-verm" />
            Every package includes a kickoff call, source files and friendly
            support —{" "}
            <a href="#contact" className="font-bold text-ink underline decoration-verm decoration-2 underline-offset-4 hover:text-verm">
              ask for a custom quote
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}