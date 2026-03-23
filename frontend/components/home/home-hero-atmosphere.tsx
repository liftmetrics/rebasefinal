"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

/** Primary follow — restrained so the haze never feels twitchy */
const POINTER_MAX_X = 6.25;
const POINTER_MAX_Y = 4.35;
/** Inner layer moves slightly opposite cursor for dimensional depth */
const POINTER_COUNTER = 0.47;
/** Slightly snappier than before; still slow vs UI micro-interactions */
const QUICK_DURATION = 1.58;
const QUICK_COUNTER_DURATION = 1.78;
const QUICK_EASE = "power3.out";

/**
 * Homepage hero: layered CSS haze + GSAP drift, indigo hue motion, soft opacity
 * breathe, and dual-layer gsap.quickTo parallax (follow + subtle counter-shift).
 * Tuned for visible-but-quiet atmosphere: slow sine eases, low-amplitude motion.
 */
export function HomeHeroAtmosphere() {
  const rootRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const parallaxInnerRef = useRef<HTMLDivElement>(null);
  const blobARef = useRef<HTMLDivElement>(null);
  const blobBRef = useRef<HTMLDivElement>(null);
  const blobCRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (reduced.matches) return;

      const root = rootRef.current;
      const parallax = parallaxRef.current;
      const inner = parallaxInnerRef.current;
      const a = blobARef.current;
      const b = blobBRef.current;
      const c = blobCRef.current;
      if (!root || !parallax || !inner || !a || !b || !c) return;

      const section = root.closest("section");
      if (!section) return;

      gsap.set([a, b, c], {
        transformOrigin: "50% 50%",
        force3D: true,
      });
      gsap.set([parallax, inner], { x: 0, y: 0, force3D: true });
      [a, b, c].forEach((el) => {
        el.style.setProperty("--haze-hue", "0deg");
      });

      let moveHandler: ((e: MouseEvent) => void) | undefined;

      const ctx = gsap.context(() => {
        /* Ambient drift + scale */
        gsap.to(a, {
          x: 45,
          y: -35,
          duration: 52,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(a, {
          scale: 1.088,
          duration: 41,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(b, {
          x: -41,
          y: 33,
          rotation: 6.35,
          duration: 58,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(b, {
          scale: 0.934,
          duration: 35,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(c, {
          x: 31,
          y: 43,
          duration: 44,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(c, {
          scale: 1.066,
          duration: 29,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        /* Very slight indigo motion — hue shifts stay in low single digits */
        gsap.fromTo(
          a,
          { "--haze-hue": "0deg" },
          {
            "--haze-hue": "14deg",
            duration: 48,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
        gsap.fromTo(
          b,
          { "--haze-hue": "-2deg" },
          {
            "--haze-hue": "10deg",
            duration: 56,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
        gsap.fromTo(
          c,
          { "--haze-hue": "1deg" },
          {
            "--haze-hue": "-9deg",
            duration: 42,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );

        /* Soft collective “breath” — atmospheric, not flashy */
        gsap.fromTo(
          inner,
          { opacity: 0.91 },
          {
            opacity: 1,
            duration: 24,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );

        const quickParallaxX = gsap.quickTo(parallax, "x", {
          duration: QUICK_DURATION,
          ease: QUICK_EASE,
        });
        const quickParallaxY = gsap.quickTo(parallax, "y", {
          duration: QUICK_DURATION,
          ease: QUICK_EASE,
        });
        const quickCounterX = gsap.quickTo(inner, "x", {
          duration: QUICK_COUNTER_DURATION,
          ease: QUICK_EASE,
        });
        const quickCounterY = gsap.quickTo(inner, "y", {
          duration: QUICK_COUNTER_DURATION,
          ease: QUICK_EASE,
        });

        moveHandler = (e: MouseEvent) => {
          const rect = section.getBoundingClientRect();
          const inside =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;

          if (!inside) {
            quickParallaxX(0);
            quickParallaxY(0);
            quickCounterX(0);
            quickCounterY(0);
            return;
          }

          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width / 2)));
          const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (rect.height / 2)));

          const px = nx * POINTER_MAX_X;
          const py = ny * POINTER_MAX_Y;
          quickParallaxX(px);
          quickParallaxY(py);
          /* Subtle counter-shift — opposite sign, scaled (dimensional, still soft) */
          quickCounterX(-px * POINTER_COUNTER);
          quickCounterY(-py * POINTER_COUNTER);
        };

        window.addEventListener("mousemove", moveHandler, { passive: true });
      }, rootRef);

      return () => {
        if (moveHandler) {
          window.removeEventListener("mousemove", moveHandler);
        }
        ctx.revert();
      };
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="home-hero-atmosphere" aria-hidden="true">
      <div className="home-hero-atmosphere__grid" />
      <div ref={parallaxRef} className="home-hero-atmosphere__parallax">
        <div ref={parallaxInnerRef} className="home-hero-atmosphere__parallax-inner">
          <div
            ref={blobARef}
            className="home-hero-atmosphere__blob home-hero-atmosphere__blob--a"
          />
          <div
            ref={blobBRef}
            className="home-hero-atmosphere__blob home-hero-atmosphere__blob--b"
          />
          <div
            ref={blobCRef}
            className="home-hero-atmosphere__blob home-hero-atmosphere__blob--c"
          />
        </div>
      </div>
    </div>
  );
}
