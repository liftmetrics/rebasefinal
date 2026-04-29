"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import {
  ShaderMount,
  emptyPixel,
  getShaderColorFromString,
  liquidMetalFragmentShader,
  LiquidMetalShapes,
  ShaderFitOptions,
} from "@paper-design/shaders";
import type { LiquidMetalUniforms } from "@paper-design/shaders";
import { cn } from "@/lib/utils";

/** Framer default speed is 1; 15% slower → 0.85 */
const DEFAULT_LIQUID_METAL_SPEED = 0.85;

/** TL bright silver → steel → deep navy BR (~135deg), static closed state */
const STATIC_METAL_RING = `linear-gradient(135deg,
  #ffffff 0%,
  #eef1f8 12%,
  #c5ccdc 32%,
  #8b96b0 52%,
  #4a5468 72%,
  #252a38 88%,
  #12151c 100%)`;

const LIQUID_METAL_LIVE: Omit<LiquidMetalUniforms, "u_image"> = {
  u_fit: ShaderFitOptions.contain,
  u_scale: 1.6,
  u_rotation: 0,
  u_originX: 0.5,
  u_originY: 0.5,
  u_offsetX: 0.1,
  u_offsetY: -0.1,
  u_worldWidth: 0,
  u_worldHeight: 0,
  u_colorBack: getShaderColorFromString("#4a5088"),
  u_colorTint: getShaderColorFromString("rgba(130, 138, 220, 0.5)"),
  u_repetition: 1.6,
  u_softness: 0.45,
  u_shiftRed: 0.35,
  u_shiftBlue: 0.35,
  u_distortion: 0,
  u_contour: 0,
  u_angle: 120,
  u_shape: LiquidMetalShapes.circle,
  u_isImage: false,
};

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Image failed to load"));
    img.src = src;
  });
}

export type LiquidMetalIconButtonProps =
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    shaderSpeed?: number;
    /**
     * When true, animated liquid metal fades in over the static gradient ring.
     * When false, only the CSS gradient + inner face show (no WebGL cost until first true).
     */
    shaderActive?: boolean;
  };

export const LiquidMetalIconButton = forwardRef<
  HTMLButtonElement,
  LiquidMetalIconButtonProps
>(function LiquidMetalIconButton(
  {
    shaderSpeed = DEFAULT_LIQUID_METAL_SPEED,
    shaderActive = false,
    className,
    type = "button",
    children,
    ...props
  },
  ref
) {
  const shaderHostRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<ShaderMount | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const shaderActiveRef = useRef(shaderActive);
  const shaderSpeedRef = useRef(shaderSpeed);

  useEffect(() => {
    shaderActiveRef.current = shaderActive;
    shaderSpeedRef.current = shaderSpeed;
  }, [shaderActive, shaderSpeed]);

  const [reduceMotion, setReduceMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const showMetalLayer = shaderActive && !reduceMotion && !webglFailed;

  useEffect(() => {
    if (!showMetalLayer) return;
    const host = shaderHostRef.current;
    if (!host) return;

    let cancelled = false;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncSpeed = () => {
      const m = mountRef.current;
      if (!m) return;
      const run = shaderActiveRef.current && !mq.matches;
      m.setSpeed(run ? shaderSpeedRef.current : 0);
    };

    (async () => {
      try {
        const img = await loadImage(emptyPixel);
        if (cancelled) return;
        mountRef.current?.dispose();
        mountRef.current = new ShaderMount(
          host,
          liquidMetalFragmentShader,
          { u_image: img, ...LIQUID_METAL_LIVE },
          { alpha: true, premultipliedAlpha: true },
          0,
          0,
          1.5
        );
        syncSpeed();
      } catch {
        if (!cancelled) setWebglFailed(true);
      }
    })();

    mq.addEventListener("change", syncSpeed);
    return () => {
      cancelled = true;
      mq.removeEventListener("change", syncSpeed);
      mountRef.current?.dispose();
      mountRef.current = null;
    };
  }, [showMetalLayer]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const m = mountRef.current;
    if (!m) return;
    m.setSpeed(!mq.matches && shaderActive ? shaderSpeed : 0);
  }, [shaderActive, shaderSpeed]);

  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "relative isolate flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full sm:h-11 sm:w-11",
        "shadow-[0_0_28px_rgba(255,255,255,0.06)]",
        "transition-[transform] duration-300 ease-out",
        className
      )}
      {...props}
    >
      <span
        className="pointer-events-none absolute inset-0 z-0 rounded-full"
        style={{ background: STATIC_METAL_RING }}
        aria-hidden
      />

      {showMetalLayer && (
        <div
          ref={shaderHostRef}
          className={cn(
            "pointer-events-none absolute inset-0 z-[1] overflow-hidden rounded-full transition-opacity duration-500 ease-out motion-reduce:transition-none",
            shaderActive ? "opacity-100" : "opacity-0"
          )}
          aria-hidden
        />
      )}

      <span
        className="pointer-events-none absolute inset-[11%] z-[2] rounded-full bg-[#EEEEEE] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]"
        aria-hidden
      />

      <span className="relative z-[3] flex items-center justify-center text-black">
        {children}
      </span>
    </button>
  );
});
