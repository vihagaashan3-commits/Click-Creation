import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "../data";
import { Eyebrow, Reveal, ArrowUpRight, Star } from "./ui";

export function Work() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [active, setActive] = useState<Project | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const mx = useMotionValue(-600);
  const my = useMotionValue(-600);
  const x = useSpring(mx, { stiffness: 260, damping: 30, mass: 0.6 });
  const y = useSpring(my, { stiffness: 260, damping: 30, mass: 0.6 });

  useEffect(() => {
    if (active) {
      const previousFocus = document.activeElement as HTMLElement | null;
      document.body.style.overflow = "hidden";
      closeButton.current?.focus({ preventScroll: true });
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") setActive(null);
      };
      window.addEventListener("keydown", onKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKeyDown);
        previousFocus?.focus({ preventScroll: true });
      };
    }
  }, [active]);

  return (
    <section id="work" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* header */}
        <div className="mb-14 flex flex-col gap-8 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <Eyebrow num="01">Design Concepts</Eyebrow>
            </Reveal>
            <h2 className="mt-6 font-display font-extrabold uppercase leading-[0.9] tracking-tight">
              <Reveal delay={0.05}>
                <span className="block text-4xl sm:text-5xl md:text-6xl xl:text-8xl">Work that</span>
              </Reveal>
              <Reveal delay={0.15}>
                <span className="block text-4xl text-stroke-ink sm:text-5xl md:text-6xl xl:text-8xl">
                  works hard
                </span>
              </Reveal>
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-xs text-sm leading-relaxed text-smoke">
              A glimpse of the possibilities. Explore these sample concepts for
              websites, brands and apps.
            </p>
          </Reveal>
        </div>

        {/* list */}
        <div
          onMouseMove={(e) => {
            mx.set(e.clientX);
            my.set(e.clientY);
          }}
          onMouseLeave={() => setHovered(null)}
        >
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05} y={30}>
              <article
                onMouseEnter={() => setHovered(i)}
                className="group relative cursor-pointer border-t border-ink/15 transition-colors duration-300 last:border-b hover:bg-ink hover:text-bone"
              >
                <button
                  type="button"
                  className="absolute inset-0 z-10 w-full focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-verm"
                  aria-label={`View ${p.title} concept`}
                  onClick={() => {
                    setHovered(null);
                    setActive(p);
                  }}
                />
                {/* mobile thumbnail */}
                <div className="overflow-hidden px-0 pt-6 lg:hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col gap-3 px-1 py-7 lg:flex-row lg:items-center lg:gap-6 lg:px-4 lg:py-9">
                  <span className="w-12 shrink-0 text-sm tabular-nums text-ink/40 transition-colors duration-300 group-hover:text-vermlt">
                    0{i + 1}
                  </span>
                  <h3 className="min-w-0 flex-1 font-display text-3xl font-extrabold uppercase leading-none tracking-tight transition-transform duration-300 group-hover:translate-x-3 md:text-5xl lg:text-4xl xl:text-5xl 2xl:text-6xl">
                    {p.title}
                  </h3>
                  <span className="hidden text-xs uppercase tracking-[0.2em] opacity-60 lg:block">
                    {p.sector}
                  </span>
                  <span
                    className="w-fit border border-current px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] md:text-xs"
                    style={{ borderColor: hovered === i ? p.accent : undefined }}
                  >
                    {p.category}
                  </span>
                  <span className="text-xs uppercase tracking-[0.15em] opacity-60">Concept</span>
                  <ArrowUpRight className="h-6 w-6 shrink-0 transition-all duration-300 group-hover:rotate-45 group-hover:text-vermlt md:h-8 md:w-8" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-smoke">
            <Star className="h-3 w-3 text-verm" />
            Sample concepts created for inspiration
          </p>
        </Reveal>
      </div>

      {/* floating hover preview (desktop) */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block"
        style={{ x, y }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 relative h-[400px] w-[320px] overflow-hidden bg-ink shadow-2xl"
          initial={false}
          animate={{
            scale: hovered !== null ? 1 : 0.5,
            rotate: hovered !== null ? -3 : 8,
            opacity: hovered !== null ? 1 : 0,
          }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
        >
          <AnimatePresence mode="popLayout">
            {hovered !== null && (
              <motion.img
                key={projects[hovered].id}
                src={projects[hovered].image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.2 }}
                animate={{ opacity: 1, scale: 1.05 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
              />
            )}
          </AnimatePresence>
          {hovered !== null && (
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-ink/85 px-4 py-2 text-bone">
              <span className="font-display text-xs font-bold uppercase tracking-[0.2em]">
                {projects[hovered].title}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-vermlt">
                {projects[hovered].category}
              </span>
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* case modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-ink/85 backdrop-blur-sm"
              onClick={() => setActive(null)}
            />
            <motion.div
              className="relative grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-y-auto bg-bone lg:grid-cols-2"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-title"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative min-h-[260px] lg:min-h-full">
                <img
                  src={active.image}
                  alt={active.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-6 p-7 md:p-10">
                <div className="flex items-start justify-between gap-4">
                  <span
                    className="px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-bone"
                    style={{ backgroundColor: active.accent }}
                  >
                    {active.category} / Concept
                  </span>
                  <button
                    ref={closeButton}
                    onClick={() => setActive(null)}
                    className="relative h-9 w-9 shrink-0 border border-ink/30 transition-colors hover:bg-ink hover:text-bone"
                    aria-label="Close case study"
                  >
                    <span className="absolute top-1/2 left-1/2 h-0.5 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-current" />
                    <span className="absolute top-1/2 left-1/2 h-0.5 w-4 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-current" />
                  </button>
                </div>

                <h3 id="project-title" className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-5xl">
                  {active.title}
                </h3>

                <p className="text-sm uppercase tracking-[0.2em] text-smoke">
                  {active.sector}
                </p>

                <p className="text-base leading-relaxed text-ink/80 md:text-lg">
                  {active.description}
                </p>

                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-smoke">
                    Deliverables
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {active.deliverables.map((d) => (
                      <span
                        key={d}
                        className="border border-ink/25 px-3 py-1.5 text-xs font-medium"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-ink/15 pt-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-smoke">
                      Design focus
                    </p>
                    <p className="font-display text-lg font-bold text-verm">
                      {active.focus}
                    </p>
                  </div>
                  <a
                    href="#contact"
                    onClick={() => setActive(null)}
                    className="group flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]"
                  >
                    Start something like this
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
