"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

// Half of the 14 px dot — subtracted so the dot center sits on the cursor
const HALF = 7;

export function CustomCursor() {
  const moveX = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const moveY = useRef<ReturnType<typeof gsap.quickTo> | null>(null);

  useGSAP(() => {
    if (window.innerWidth < 1024) return;

    // quickTo creates a cached setter — much cheaper than gsap.to on every event
    moveX.current = gsap.quickTo(".pointer", "x", { duration: 0.3, ease: "power2.out" });
    moveY.current = gsap.quickTo(".pointer", "y", { duration: 0.3, ease: "power2.out" });

    const onMove = (e: MouseEvent) => {
      moveX.current?.(e.clientX - HALF);
      moveY.current?.(e.clientY - HALF);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return <div className="pointer" aria-hidden="true" />;
}
