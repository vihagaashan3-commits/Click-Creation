import { motion } from "framer-motion";
import { steps } from "../data";
import { Eyebrow, Reveal } from "./ui";

const accents = ["#f13a17", "#2438ff", "#f13a17", "#2438ff"];

export function Process() {
  return (
    <section id="process" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="mb-14 flex flex-col gap-8 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <Eyebrow num="04">Process</Eyebrow>
            </Reveal>
            <h2 className="mt-6 font-display font-extrabold uppercase leading-[0.9] tracking-tight">
              <Reveal delay={0.05}>
                <span className="block text-4xl sm:text-5xl md:text-6xl xl:text-8xl">No mystery.</span>
              </Reveal>
              <Reveal delay={0.15}>
                <span className="block text-4xl text-stroke-ink sm:text-5xl md:text-6xl xl:text-8xl">
                  Just method.
                </span>
              </Reveal>
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-xs text-sm leading-relaxed text-smoke">
              A clear process keeps every project moving, from the first
              conversation to the final handoff.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-px overflow-hidden border border-ink/15 bg-ink/15 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              className="group relative bg-bone p-7 transition-transform duration-300 hover:-translate-y-2 md:p-9"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className="absolute left-0 top-0 h-1 w-0 transition-all duration-500 group-hover:w-full"
                style={{ backgroundColor: accents[i] }}
              />
              <div className="flex items-start justify-between">
                <span className="font-display text-6xl font-extrabold text-stroke-soft transition-colors duration-300 group-hover:text-verm md:text-7xl">
                  {s.num}
                </span>
                <span className="border border-ink/25 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]">
                  {s.span}
                </span>
              </div>
              <h3 className="mt-8 font-display text-2xl font-extrabold uppercase tracking-tight">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{s.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
