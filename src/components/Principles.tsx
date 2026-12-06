import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { principles } from "../data";
import { Eyebrow, Reveal, ArrowRight } from "./ui";

const variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 90 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -90 }),
};

export function Principles() {
  const [[index, dir], setIndex] = useState<[number, number]>([0, 1]);

  const paginate = (d: number) => {
    setIndex(([i]) => [(i + d + principles.length) % principles.length, d]);
  };

  // auto-advance, resets whenever index changes
  useEffect(() => {
    const id = setInterval(() => paginate(1), 6000);
    return () => clearInterval(id);
  }, [index]);

  const principle = principles[index];

  return (
    <section className="relative overflow-hidden bg-cobalt py-24 text-bone md:py-32">
      {/* decorative oversized asterisk */}
      <span className="pointer-events-none absolute -right-20 -top-24 select-none font-display text-[26rem] font-extrabold leading-none text-bone/5">
        ✺
      </span>

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <Eyebrow num="05" className="text-bone/80">
            The Click Creation Way
          </Eyebrow>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="min-h-[280px] lg:col-span-9">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={index}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="max-w-4xl font-accent text-3xl italic leading-[1.15] md:text-5xl">
                  {principle.copy}
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/40 font-display text-sm font-bold">
                    0{index + 1}
                  </span>
                  <span>
                    <span className="block font-display text-sm font-bold uppercase tracking-wide">
                      {principle.title}
                    </span>
                    <span className="block text-xs uppercase tracking-[0.2em] text-bone/60">
                      Our creative approach
                    </span>
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-6 lg:col-span-3 lg:flex-col lg:items-end">
            <span className="font-display text-sm font-bold tabular-nums tracking-[0.2em]">
              0{index + 1} <span className="text-bone/40">/ 0{principles.length}</span>
            </span>
            <div className="flex gap-3">
              <button
                onClick={() => paginate(-1)}
                aria-label="Previous principle"
                className="group flex h-12 w-12 items-center justify-center border border-bone/40 transition-colors duration-300 hover:bg-bone hover:text-cobalt"
              >
                <ArrowRight className="h-5 w-5 rotate-180 transition-transform group-hover:-translate-x-0.5" />
              </button>
              <button
                onClick={() => paginate(1)}
                aria-label="Next principle"
                className="group flex h-12 w-12 items-center justify-center border border-bone/40 transition-colors duration-300 hover:bg-bone hover:text-cobalt"
              >
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
            {/* progress ticks */}
            <div className="hidden gap-1.5 lg:flex">
              {principles.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 transition-all duration-500 ${
                    i === index ? "w-8 bg-vermlt" : "w-3 bg-bone/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
