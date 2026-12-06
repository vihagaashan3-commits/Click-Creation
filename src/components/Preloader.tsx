import { animate, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { studio } from "../config";

export function Preloader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  const fired = useRef(false);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.9,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, []);

  useEffect(() => {
    if (n >= 100 && !fired.current) {
      fired.current = true;
      const t = setTimeout(onDone, 500);
      return () => clearTimeout(t);
    }
  }, [n, onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 text-bone md:p-10"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.3em]">
        <span className="font-display font-bold">{studio.name}</span>
        <span className="hidden sm:block text-bone/60">Creative Design Studio</span>
        <span className="text-vermlt">Design Studio</span>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-bone/60">
          <span className="inline-block h-2 w-2 rounded-full bg-verm animate-blink" />
          Loading the loud bits
        </div>
        <p className="max-w-sm font-accent italic text-xl text-bone/80 md:text-2xl">
          “Design that refuses to whisper.”
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="h-px w-full bg-bone/15">
          <div className="h-px bg-verm" style={{ width: `${n}%` }} />
        </div>
        <div className="flex items-end justify-between">
          <span className="text-[11px] uppercase tracking-[0.3em] text-bone/60">
            Web ✺ Graphic ✺ App
          </span>
          <span className="font-display text-6xl font-extrabold leading-none tabular-nums md:text-8xl">
            {n}
            <span className="text-verm">%</span>
          </span>
        </div>
      </div>
    </motion.div>
  );
}
