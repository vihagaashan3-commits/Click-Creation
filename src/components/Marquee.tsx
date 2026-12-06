import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export function Marquee({
  children,
  className,
  innerClassName,
  reverse = false,
  duration = "30s",
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  reverse?: boolean;
  duration?: string;
}) {
  return (
    <div className={cn("overflow-hidden whitespace-nowrap", className)}>
      <div
        className={cn("flex w-max animate-marquee", innerClassName)}
        style={{ animationDuration: duration, animationDirection: reverse ? "reverse" : "normal" }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
