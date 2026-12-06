import { useEffect, useState } from "react";
import { studio } from "../config";
import { Marquee } from "./Marquee";
import { Magnetic, Reveal, ArrowUpRight, Star } from "./ui";

const explore = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Process", href: "#process" },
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

export function Contact() {
  const time = useClock();

  return (
    <footer id="contact" className="relative overflow-x-clip bg-ink text-bone">
      {/* diagonal availability ticker */}
      <div className="relative -mb-6 -rotate-2 scale-x-105 overflow-hidden border-y-2 border-ink bg-verm py-3 text-ink">
        <Marquee duration="22s" reverse>
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="flex items-center gap-5 pr-5 font-display text-sm font-extrabold uppercase tracking-[0.2em]"
            >
              Click Creation <Star className="h-3.5 w-3.5" /> Let's create together
              <Star className="h-3.5 w-3.5" />
            </span>
          ))}
        </Marquee>
      </div>

      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-32 md:px-10 md:pt-44">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.3em] text-bone/50 md:text-xs">
            ( 06 ) — Say hi
          </p>
        </Reveal>

        <h2 className="mt-8 font-display font-extrabold uppercase leading-[0.9] tracking-tight">
          <Reveal delay={0.05} y={60}>
            <span className="block whitespace-nowrap text-[8.5vw] md:text-[min(8vw,8rem)]">Let's make</span>
          </Reveal>
          <Reveal delay={0.15} y={60}>
            <span className="block whitespace-nowrap text-[7vw] md:text-[min(7vw,7rem)]">
              something{" "}
              <span className="font-accent italic lowercase text-vermlt">loud.</span>
            </span>
          </Reveal>
        </h2>

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-wrap items-center gap-6 md:mt-16">
            <Magnetic strength={0.4} className="max-w-full">
              <a
                href={`mailto:${studio.email}`}
                className="group inline-flex max-w-full items-center gap-3 rounded-full border-2 border-bone px-4 py-4 font-body text-sm font-bold transition-colors duration-300 hover:bg-bone hover:text-ink md:px-8 md:py-5 md:text-lg"
              >
                <span className="min-w-0 break-all">{studio.email}</span>
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 md:h-6 md:w-6" />
              </a>
            </Magnetic>
            <span className="max-w-xs text-sm text-bone/50">
              Example email address. Replace it with your real business email before launch.
            </span>
          </div>
        </Reveal>

        {/* meta grid */}
        <div className="mt-20 grid gap-10 border-t border-bone/15 pt-12 md:mt-28 md:grid-cols-4">
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-bone/40">
              Example contact
            </p>
            <a href={`mailto:${studio.email}`} className="break-all text-sm hover:text-vermlt">
              {studio.email}
            </a>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-bone/40">
              Explore
            </p>
            <ul className="space-y-1.5">
              {explore.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-bone/40">
              Studio
            </p>
            <p className="text-sm leading-relaxed text-bone/80">
              Websites, graphic design and apps for ideas worth sharing.
            </p>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-bone/40">
              Your local time
            </p>
            <p className="text-sm leading-relaxed text-bone/80">
              <span className="inline-block font-display text-2xl font-bold tabular-nums text-vermlt">
                {time}
              </span>
              <br />
              <span className="text-bone/50">Good ideas can start anytime.</span>
            </p>
          </div>
        </div>

        {/* giant wordmark marquee */}
        <Marquee className="mt-16 border-t border-bone/15 pt-10" duration="40s">
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="flex items-center gap-10 pr-10 font-display text-[16vw] font-extrabold uppercase leading-none text-stroke-bone md:text-[10vw]"
            >
              {studio.name} <Star className="h-10 w-10 text-verm md:h-14 md:w-14" />
            </span>
          ))}
        </Marquee>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-bone/15 pt-6 text-[10px] uppercase tracking-[0.22em] text-bone/40 md:flex-row">
          <span>&copy; {new Date().getFullYear()} {studio.name}. All rights reserved.</span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-verm animate-pulse" />
            Creative by design
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2 hover:text-bone"
          >
            Back to top
            <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
