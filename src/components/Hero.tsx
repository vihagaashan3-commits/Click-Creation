import { motion, useAnimationControls } from "framer-motion";
import { useEffect, useState, type MouseEvent } from "react";
import { marqueeWords } from "../data";
import { Marquee } from "./Marquee";
import { ArrowUpRight, Magnetic, Star } from "./ui";

type Ripple = { id: number; x: number; y: number };

/**
 * One word of the logo, split into letters.
 * - "enter": letters rise out of an overflow mask, staggered
 * - "flash": on click, letters pop in a vermilion wave
 * - hover: each letter lifts and turns vermilion on its own
 */
function TitleWord({
  word,
  className,
}: {
  word: string;
  className: string;
}) {
  return (
    <motion.span
      className={`block overflow-hidden whitespace-nowrap pb-[0.08em] ${className}`}
      aria-hidden="true"
      variants={{
        hidden: {},
        enter: { transition: { staggerChildren: 0.05, delayChildren: 0.35 } },
        flash: { transition: { staggerChildren: 0.035 } },
      }}
    >
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block origin-bottom will-change-transform"
          variants={{
            hidden: { y: "115%", rotate: 8 },
            enter: {
              y: "0%",
              rotate: 0,
              transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
            },
            flash: {
              scale: [1, 1.25, 1],
              color: ["#16150f", "#f13a17", "#16150f"],
              transition: { duration: 0.55, ease: "easeOut" },
            },
          }}
          whileHover={{
            y: "-7%",
            color: "#f13a17",
            transition: { duration: 0.18 },
          }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </motion.span>
  );
}

export function Hero() {
  const controls = useAnimationControls();
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    void controls.start("enter");
  }, [controls]);

  const handleTitleClick = (e: MouseEvent<HTMLHeadingElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setRipples((r) => [
      ...r,
      { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
    ]);
    void controls.start("flash").then(() => controls.start("enter"));
  };

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden bg-bone"
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      >
        <img
          src="/images/click-creation-hero.jpg"
          alt=""
          className="h-full w-full object-cover object-[70%_center] md:object-[60%_center] lg:object-center"
        />
        <div className="absolute inset-0 bg-bone/55 sm:bg-bone/35 lg:bg-bone/15" />
      </motion.div>

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 pb-14 pt-28 md:px-10 md:pb-16 md:pt-32">
        <motion.p
          className="mb-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-ink/70 md:mb-9"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-verm" />
          Independent creative design studio
        </motion.p>

        <motion.h1
          aria-label="Click Creation"
          onClick={handleTitleClick}
          animate={controls}
          initial="hidden"
          variants={{ hidden: {}, flash: {} }}
          className="relative cursor-pointer select-none font-display font-extrabold uppercase leading-[0.85] tracking-[-0.055em]"
        >
          <TitleWord
            word="Click"
            className="text-[16vw] md:text-[min(12vw,11.5rem)]"
          />
          <TitleWord
            word="Creation"
            className="text-[10vw] md:text-[min(10.3vw,9.7rem)]"
          />

          {/* click shockwave rings */}
          {ripples.map((r) => (
            <motion.span
              key={r.id}
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border-4 border-verm"
              style={{ left: r.x, top: r.y, width: 28, height: 28 }}
              initial={{ opacity: 0.9, scale: 0.3, x: -14, y: -14 }}
              animate={{ opacity: 0, scale: 7 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              onAnimationComplete={() =>
                setRipples((rs) => rs.filter((x) => x.id !== r.id))
              }
            />
          ))}
        </motion.h1>

        <motion.p
          className="mt-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-ink/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          <span className="inline-block animate-bounce">↓</span> psst — try
          clicking the name
        </motion.p>

        <motion.div
          className="mt-8 max-w-xl md:mt-10"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-display text-xl font-bold leading-tight md:text-3xl">
            Design that refuses to{" "}
            <span className="font-accent text-3xl font-normal italic text-verm md:text-5xl">
              whisper.
            </span>
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/75 md:text-base">
            Websites, graphic design and apps made to help your ideas stand out.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Magnetic>
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 bg-ink px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.15em] text-bone transition-colors duration-300 hover:bg-verm"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </Magnetic>
            <a
              href="#work"
              className="group text-sm font-semibold uppercase tracking-[0.15em]"
            >
              See the work
              <span className="block h-px w-full origin-left bg-ink transition-transform duration-300 group-hover:scale-x-0" />
              <span className="-mt-px block h-px w-full origin-right scale-x-0 bg-verm transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          </div>
        </motion.div>
      </div>

      <Marquee className="relative border-y-2 border-ink bg-ink py-3 text-bone" duration="26s">
        {marqueeWords.map((word) => (
          <span key={word} className="flex items-center gap-6 pr-6 font-display text-sm font-bold uppercase tracking-[0.25em] md:text-base">
            {word}
            <Star className="h-3.5 w-3.5 text-verm" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
