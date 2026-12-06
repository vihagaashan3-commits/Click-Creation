import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { services } from "../data";
import { Eyebrow, Reveal, ArrowUpRight, Plus } from "./ui";
import { cn } from "../utils/cn";

export function Services() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="services" className="relative bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="mb-14 flex flex-col gap-8 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <Eyebrow num="02">Capabilities</Eyebrow>
            </Reveal>
            <h2 className="mt-6 font-display font-extrabold uppercase leading-[0.9] tracking-tight">
              <Reveal delay={0.05}>
                <span className="block text-4xl sm:text-5xl md:text-6xl xl:text-8xl">What we</span>
              </Reveal>
              <Reveal delay={0.15}>
                <span className="block text-4xl sm:text-5xl md:text-6xl xl:text-8xl">
                  do <span className="font-accent italic lowercase font-normal text-cobalt">best</span>
                </span>
              </Reveal>
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-xs text-sm leading-relaxed text-smoke">
              Four disciplines, one obsession: work that performs. Open a row —
              we don't hide the fine print.
            </p>
          </Reveal>
        </div>

        <div className="border-t border-ink/15">
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={s.index} delay={i * 0.06} y={24}>
                <div
                  className={cn(
                    "border-b border-ink/15 transition-colors duration-300",
                    isOpen ? "bg-ink text-bone" : "hover:bg-ink/[0.04]"
                  )}
                >
                  <button
                    data-hover
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-2 py-7 text-left lg:grid-cols-[80px_minmax(0,1fr)_auto_60px] lg:gap-6 lg:px-4 lg:py-9"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={cn(
                        "text-sm tabular-nums transition-colors",
                        isOpen ? "text-vermlt" : "text-ink/40"
                      )}
                    >
                      ({s.index})
                    </span>
                    <span className="min-w-0 font-display text-xl font-extrabold uppercase leading-tight tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl">
                      {s.title}
                    </span>
                    <span
                      className={cn(
                        "hidden text-[10px] uppercase tracking-[0.25em] lg:block",
                        isOpen ? "text-bone/50" : "text-smoke"
                      )}
                    >
                      {s.tagline}
                    </span>
                    <Plus
                      className={cn(
                        "h-6 w-6 justify-self-end transition-transform duration-500 md:h-8 md:w-8",
                        isOpen && "rotate-45 text-vermlt"
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 px-2 pb-10 md:grid-cols-2 md:gap-16 md:px-4 md:pl-[116px]">
                          <p className="max-w-md text-base leading-relaxed text-bone/75 md:text-lg">
                            {s.description}
                          </p>
                          <div>
                            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-bone/40">
                              Typical deliverables
                            </p>
                            <ul className="flex flex-wrap gap-2">
                              {s.deliverables.map((d) => (
                                <li
                                  key={d}
                                  className="border border-bone/25 px-3 py-1.5 text-xs font-medium text-bone/85"
                                >
                                  {d}
                                </li>
                              ))}
                            </ul>
                            <a
                              href="#contact"
                              className="group mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-vermlt"
                            >
                              Discuss this
                              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
