"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { HomepageHeroAtmosphere } from "@/components/home/homepage-hero-atmosphere";

const PARTICLES = [
  { left: 12, top: 28, size: 2.5, depth: 10 },
  { left: 18, top: 54, size: 1.6, depth: 6 },
  { left: 27, top: 19, size: 1.2, depth: 4 },
  { left: 34, top: 68, size: 2.1, depth: 8 },
  { left: 42, top: 34, size: 1.4, depth: 5 },
  { left: 49, top: 78, size: 1.8, depth: 7 },
  { left: 58, top: 24, size: 2.4, depth: 9 },
  { left: 64, top: 58, size: 1.3, depth: 5 },
  { left: 72, top: 38, size: 1.7, depth: 6 },
  { left: 81, top: 66, size: 2.2, depth: 8 },
  { left: 88, top: 28, size: 1.4, depth: 4 },
  { left: 93, top: 52, size: 1.9, depth: 7 },
] as const;

type Home2GsapAtmosphereProps = {
  particles?: boolean;
};

export function Home2GsapAtmosphere({ particles = false }: Home2GsapAtmosphereProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const field = fieldRef.current;
    if (!root || !field) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const section = root.closest("section, [data-home2-atmosphere-region]");
    const blobs = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll("[data-home2-blob]"),
    );
    const particleShells = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll("[data-home2-particle]"),
    );
    const particleDots = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll("[data-home2-particle-dot]"),
    );
    const xTo = gsap.quickTo(root, "--home2-x", {
      duration: 1.8,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(root, "--home2-y", {
      duration: 1.8,
      ease: "power3.out",
    });

    const ctx = gsap.context(() => {
      gsap.to(field, {
        rotate: 2.2,
        scale: 1.035,
        duration: 36,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      blobs.forEach((blob, index) => {
        gsap.to(blob, {
          x: index % 2 === 0 ? "8vw" : "-7vw",
          y: index === 1 ? "6vh" : "-5vh",
          scale: index === 2 ? 1.18 : 1.1,
          rotate: index % 2 === 0 ? 10 : -8,
          opacity: index === 0 ? 0.62 : 0.5,
          duration: 22 + index * 7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      particleDots.forEach((particle, index) => {
        gsap.set(particle, {
          autoAlpha: index % 4 === 0 ? 0.48 : 0.36,
        });
        gsap.to(particle, {
          x: index % 2 === 0 ? 8 : -7,
          y: index % 3 === 0 ? -10 : 9,
          opacity: index % 4 === 0 ? 0.58 : 0.42,
          duration: 9 + (index % 5) * 2.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.24,
        });
      });
    }, root);

    const onMove = (event: Event) => {
      if (!(event instanceof MouseEvent)) return;
      const rect = root.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      const safeX = Number.isFinite(nx) ? nx : 0;
      const safeY = Number.isFinite(ny) ? ny : 0;
      xTo(safeX);
      yTo(safeY);
      particleShells.forEach((particle, index) => {
        const depth = PARTICLES[index]?.depth ?? 5;
        const direction = index % 2 === 0 ? 1 : -1;
        particle.style.setProperty("--particle-px", `${safeX * depth * direction}px`);
        particle.style.setProperty("--particle-py", `${safeY * depth * -0.7}px`);
      });
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
      particleShells.forEach((particle) => {
        particle.style.setProperty("--particle-px", "0px");
        particle.style.setProperty("--particle-py", "0px");
      });
    };

    section?.addEventListener("mousemove", onMove, { passive: true });
    section?.addEventListener("mouseleave", onLeave);

    return () => {
      section?.removeEventListener("mousemove", onMove);
      section?.removeEventListener("mouseleave", onLeave);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="home2-gsap-atm"
      aria-hidden="true"
      style={
        {
          "--home2-x": "0",
          "--home2-y": "0",
        } as React.CSSProperties
      }
    >
      <HomepageHeroAtmosphere />
      <div ref={fieldRef} className="home2-gsap-atm__field">
        <div className="home2-gsap-atm__blob home2-gsap-atm__blob--warm" data-home2-blob />
        <div className="home2-gsap-atm__blob home2-gsap-atm__blob--cool" data-home2-blob />
        <div className="home2-gsap-atm__blob home2-gsap-atm__blob--pale" data-home2-blob />
      </div>
      {particles && (
        <div className="home2-gsap-atm__particles">
          {PARTICLES.map((particle, index) => (
            <span
              key={`${particle.left}-${particle.top}`}
              className="home2-gsap-atm__particle"
              data-home2-particle
              style={
                {
                  "--particle-left": `${particle.left}%`,
                  "--particle-top": `${particle.top}%`,
                  "--particle-size": `${particle.size}px`,
                  "--particle-depth": particle.depth,
                  "--particle-delay": `${index * 0.18}s`,
                  "--particle-px": "0px",
                  "--particle-py": "0px",
                } as React.CSSProperties
              }
            >
              <span className="home2-gsap-atm__particle-dot" data-home2-particle-dot />
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
