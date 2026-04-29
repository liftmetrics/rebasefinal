"use client";

import { useEffect, useRef } from "react";

/**
 * MethodAtmosphere — evolving warm-to-cool background with gentle
 * mouse-driven parallax on the atmospheric blobs.
 *
 * Architecture (3 CSS-animated + JS-shifted layers):
 *   method-atm__dark  — static dark foundation; anchors edges/corners
 *   method-atm__warm  — warm amber blob; CSS drift + mouse parallax
 *   method-atm__cool  — cool steel-blue blob; CSS counter-drift + mouse parallax
 *
 * Interaction model:
 *   Mouse position → CSS custom properties --mat-x / --mat-y (normalised
 *   -1 → 1) on the root div.  The warm and cool blobs use translate()
 *   modulated by these properties for ±4 px of slow, dampened shift.
 *   The lerp rate (0.012) makes the shift feel heavy and magnetic —
 *   premium, not reactive.
 *
 *   prefers-reduced-motion: animations paused, no mouse tracking.
 */

const LERP = 0.012; // ~2.5 s to reach 90% of target at 60fps

export function MethodAtmosphere() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const atmosphereRoot = root;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const section = root.closest("section") as HTMLElement | null;
    if (!section) return;

    let raf = 0;
    let active = false;
    const cursor = { x: 0, y: 0 };
    const smooth = { x: 0, y: 0 };

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      cursor.x =
        ((e.clientX - rect.left) / rect.width) * 2 - 1;
      cursor.y =
        ((e.clientY - rect.top) / rect.height) * 2 - 1;
      if (!active) {
        smooth.x = cursor.x;
        smooth.y = cursor.y;
        active = true;
      }
    };

    const onLeave = () => {
      active = false;
      cursor.x = 0;
      cursor.y = 0;
    };

    section.addEventListener("mousemove", onMove, { passive: true });
    section.addEventListener("mouseleave", onLeave);

    function tick() {
      const tx = active ? cursor.x : 0;
      const ty = active ? cursor.y : 0;
      smooth.x += (tx - smooth.x) * LERP;
      smooth.y += (ty - smooth.y) * LERP;

      atmosphereRoot.style.setProperty("--mat-x", smooth.x.toFixed(4));
      atmosphereRoot.style.setProperty("--mat-y", smooth.y.toFixed(4));

      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="method-atm"
      aria-hidden="true"
      style={
        { "--mat-x": "0", "--mat-y": "0" } as React.CSSProperties
      }
    >
      <div className="method-atm__dark" />
      <div className="method-atm__warm" />
      <div className="method-atm__cool" />
    </div>
  );
}
