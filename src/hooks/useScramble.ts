import { useEffect, useRef, useState } from "react";

const CHARS = "#@%&$?!*<>/\\={}[]";

/**
 * Decodes `text` from random glyphs, left to right.
 * Returns a string the same length as `text` once running.
 */
export function useScramble(text: string, delay = 0, duration = 900) {
  const [out, setOut] = useState("");
  const raf = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOut(text);
      return;
    }

    let start: number | null = null;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = (now: number) => {
      if (start === null) start = now;
      const p = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(p * text.length);
      let s = "";
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (c === " ") {
          s += " ";
          continue;
        }
        s += i < revealed ? c : CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      setOut(p >= 1 ? text : s);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };

    timeout = setTimeout(() => {
      raf.current = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(raf.current);
    };
  }, [text, delay, duration]);

  return out;
}
