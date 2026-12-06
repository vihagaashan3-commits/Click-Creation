import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { studio } from "../config";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

function useClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const f = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function Nav() {
  const time = useClock();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  // lock body scroll when the menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-90 mix-blend-difference"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center justify-between px-5 py-5 text-[#edebe4] md:px-10">
          <a href="#top" className="group flex items-center gap-2 whitespace-nowrap font-display text-[13px] font-extrabold uppercase tracking-tight sm:text-lg">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-verm opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-verm" />
            </span>
            {studio.name}
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-xs font-medium uppercase tracking-[0.22em]"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-current transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <span className="hidden text-xs tabular-nums tracking-[0.15em] opacity-70 md:block">
              LOCAL {time}
            </span>
            <a
              href="#contact"
              className="hidden border border-current px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-[#edebe4] hover:text-black sm:block"
            >
              Start a project
            </a>
            <button
              onClick={() => setOpen(true)}
              className="flex flex-col gap-1.5 p-2 lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <span className="block h-0.5 w-7 bg-current" />
              <span className="block h-0.5 w-5 bg-current ml-auto" />
            </button>
          </div>
        </div>

        {/* scroll progress */}
        <motion.div
          className="h-[3px] origin-left bg-verm"
          style={{ scaleX: progress }}
        />
      </motion.header>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-95 flex flex-col bg-ink text-bone"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between px-5 py-5 md:px-10">
              <span className="whitespace-nowrap font-display text-[13px] font-extrabold uppercase sm:text-lg">{studio.name}</span>
              <button
                onClick={() => setOpen(false)}
                className="relative h-8 w-8"
                aria-label="Close menu"
              >
                <span className="absolute top-1/2 left-0 h-0.5 w-8 rotate-45 bg-current" />
                <span className="absolute top-1/2 left-0 h-0.5 w-8 -rotate-45 bg-current" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-1 px-6 md:px-12">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline gap-4 py-1"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="text-xs text-vermlt tabular-nums">0{i + 1}</span>
                  <span className="font-display text-5xl font-extrabold uppercase leading-tight transition-colors group-hover:text-vermlt md:text-7xl">
                    {l.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              className="flex flex-wrap items-center justify-between gap-3 border-t border-bone/15 px-6 py-6 text-xs uppercase tracking-[0.2em] text-bone/60 md:px-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <a href={`mailto:${studio.email}`} className="hover:text-vermlt">
                {studio.email}
              </a>
              <span>Creative design studio</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
