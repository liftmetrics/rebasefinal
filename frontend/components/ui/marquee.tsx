"use client";

import { Children, cloneElement, isValidElement } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
}

function withMarqueeKeys(children: React.ReactNode, suffix: string) {
  return Children.map(children, (child, i) =>
    isValidElement(child)
      ? cloneElement(child, { key: `${suffix}-${child.key ?? i}` })
      : child,
  );
}

export function Marquee({ children, className, reverse = false }: MarqueeProps) {
  return (
    <div
      className={cn("overflow-hidden mask-marquee group", className)}
    >
      <div
        className={cn(
          "flex w-max gap-16 whitespace-nowrap",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          "group-hover:[animation-play-state:paused]"
        )}
      >
        {withMarqueeKeys(children, "m1")}
        {withMarqueeKeys(children, "m2")}
      </div>
    </div>
  );
}
