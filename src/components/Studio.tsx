import { motion } from "framer-motion";
import { Eyebrow, Reveal, Star, ArrowUpRight } from "./ui";
import { cn } from "../utils/cn";

const manifesto: { t: string; c?: string }[] = [
  { t: "Most design is decoration." },
  { t: "Ours is argument.", c: "text-vermlt" },
  { t: "We believe a brand should walk into a room like it owns the building, so we sweat the details and create work that is" },
  { t: "unignorable", c: "font-accent italic text-cobaltlt normal-case" },
  { t: "by design. Thoughtful ideas, strong opinions," },
  { t: "zero templates.", c: "text-vermlt" },
];

const words = manifesto.flatMap((seg) =>
  seg.t.split(" ").map((w) => ({ w, c: seg.c }))
);

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.022 } },
};
const word = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
};

export function Studio() {
  return (
    <section id="studio" className="relative bg-ink py-24 text-bone md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <Eyebrow num="03" className="text-bone/70">
            The Studio
          </Eyebrow>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* sticky image column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <figure className="group relative overflow-hidden border border-bone/15">
                  <img
                    src="/images/studio.jpg"
                    alt="Concept image of designers collaborating in a creative studio"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover grayscale-[0.35] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <figcaption className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-ink/85 px-4 py-2.5 text-[10px] uppercase tracking-[0.22em] text-bone/70">
                    <span>The creative process</span>
                    <span className="text-vermlt">Concept image</span>
                  </figcaption>
                </figure>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-5 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-bone/50">
                  <span>Creative thinking, thoughtfully made</span>
                  <Star className="h-3.5 w-3.5 animate-spin-slow text-verm" />
                </div>
              </Reveal>
            </div>
          </div>

          {/* manifesto */}
          <div className="lg:col-span-7">
            <motion.p
              className="font-display text-2xl font-bold leading-snug md:text-[2.6rem] md:leading-[1.15]"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
            >
              {words.map(({ w, c }, i) => (
                <motion.span key={i} variants={word} className={cn("inline-block", c)}>
                  {w}
                  {i < words.length - 1 ? "\u00A0" : ""}
                </motion.span>
              ))}
            </motion.p>

            <Reveal delay={0.1}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-bone/60">
                Click Creation brings together visual design, digital thinking
                and a love for the details. From a first idea to the final
                screen, the goal is simple: make it memorable and make it matter.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <a
                href="#contact"
                className="group mt-12 inline-flex items-center gap-3 border-b border-bone/40 pb-2 text-xs font-bold uppercase tracking-[0.2em] transition-colors hover:text-vermlt"
              >
                Let's make something memorable
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
