import { useMotionValue, useSpring, motion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Custom cursor: a crisp red dot + a springy ring (mix-blend-difference on
 * the ring so it reads on both light and dark sections). Only active on fine pointers.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [seen, setSeen] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 });

  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!seen) setSeen(true);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHovering(!!t.closest("a, button, [data-hover]"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [enabled, seen, x, y]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-200" aria-hidden>
      {/* ring */}
      <motion.div
        className="absolute top-0 left-0 mix-blend-difference"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-red"
          initial={false}
          animate={{
            width: hovering ? 64 : 34,
            height: hovering ? 64 : 34,
            backgroundColor: hovering
              ? "rgba(255,255,255,0.12)"
              : "rgba(255,255,255,0)",
            opacity: seen ? 1 : 0,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
        />
      </motion.div>

      {/* dot (no blend mode, so the red stays red) */}
      <motion.div className="absolute top-0 left-0" style={{ x, y }}>
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full"
          initial={false}
          animate={{
            opacity: seen ? 1 : 0,
            scale: hovering ? 0.4 : 1,
            backgroundColor: "#ff1e0e", // change this to any color
          }}
        />
      </motion.div>
    </div>
  );
}