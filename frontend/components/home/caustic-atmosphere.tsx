"use client";

import { useEffect, useRef } from "react";

/**
 * LatticeAtmosphere — shared static obsidian grid with drifting ambient light.
 *
 * Each page passes a unique LatticeConfig to get a subtly different feel:
 *   - cell: grid spacing
 *   - lineColor / nodeColor: RGB strings
 *   - lineAlpha / nodeAlpha / nodeRadius: intensity and weight
 *   - warm / cool / pale: ambient glow RGB triplets
 *   - drift: phase offsets so each page's light moves on its own path
 */

export interface LatticeConfig {
  cell:       number;
  lineColor:  string;
  nodeColor:  string;
  lineAlpha:  number;
  nodeAlpha:  number;
  nodeRadius: number;
  lineWidth:  number;
  warm:       [number, number, number];
  cool:       [number, number, number];
  pale:       [number, number, number];
  drift:      { p1: number; p2: number; p3: number };
  warmAlpha:  number;
  coolAlpha:  number;
}

// Re-export old interface name for any remaining imports
export type CausticConfig = LatticeConfig;

export function CausticAtmosphere({ config, className = "hero-caustic" }: {
  config: LatticeConfig;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const canvasEl = canvas;
    const ctx = canvasEl.getContext("2d", { alpha: true });
    if (!ctx) return;
    const context = ctx;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const {
      cell, lineColor, nodeColor, lineAlpha, nodeAlpha, nodeRadius,
      lineWidth, warm, cool, pale, drift, warmAlpha, coolAlpha,
    } = config;

    let W = 0, H = 0;
    let raf = 0;
    let lastFrame = 0;
    const t0 = performance.now();
    let cols = 0, rows = 0, offsetX = 0, offsetY = 0;

    function resize() {
      const rect = canvasEl.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasEl.width = Math.ceil(W * dpr);
      canvasEl.height = Math.ceil(H * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(W / cell) + 2;
      rows = Math.ceil(H / cell) + 2;
      offsetX = -((cols * cell - W) * 0.5);
      offsetY = -((rows * cell - H) * 0.5);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvasEl);

    function vignette(x: number, y: number): number {
      const ex = Math.min(x / W, 1 - x / W) * 3.2;
      const ey = Math.min(y / H, 1 - y / H) * 3.0;
      return Math.min(1, ex) * Math.min(1, ey);
    }

    function paint(now: number) {
      if (W < 1 || H < 1) return;
      const t = (now - t0) * 0.00004;

      context.clearRect(0, 0, W, H);

      // ── Ambient light wash ──
      const gx1 = W * (0.28 + Math.sin(t * 0.5 + drift.p1) * 0.12);
      const gy1 = H * (0.42 + Math.cos(t * 0.35 + drift.p1) * 0.14);
      const wa = warmAlpha * 0.85 * 0.9;
      const ca = coolAlpha * 0.85 * 0.9;

      const r1 = W * (0.54 + Math.sin(t * 0.25) * 0.10);
      const grad1 = context.createRadialGradient(gx1, gy1, 0, gx1, gy1, r1);
      grad1.addColorStop(0, `rgba(${warm[0]}, ${warm[1]}, ${warm[2]}, ${wa})`);
      grad1.addColorStop(0.45, `rgba(${pale[0]}, ${pale[1]}, ${pale[2]}, ${wa * 0.40})`);
      grad1.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = grad1;
      context.fillRect(0, 0, W, H);

      const gx2 = W * (0.74 + Math.cos(t * 0.42 + drift.p2) * 0.10);
      const gy2 = H * (0.58 + Math.sin(t * 0.30 + drift.p2) * 0.12);
      const r2 = W * (0.46 + Math.cos(t * 0.2) * 0.08);
      const grad2 = context.createRadialGradient(gx2, gy2, 0, gx2, gy2, r2);
      grad2.addColorStop(0, `rgba(${cool[0]}, ${cool[1]}, ${cool[2]}, ${ca})`);
      grad2.addColorStop(0.5, `rgba(${cool[0]}, ${cool[1]}, ${cool[2]}, ${ca * 0.35})`);
      grad2.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = grad2;
      context.fillRect(0, 0, W, H);

      const gx3 = W * (0.50 + Math.sin(t * 0.6 + drift.p3) * 0.15);
      const gy3 = H * (0.35 + Math.cos(t * 0.45 + drift.p3) * 0.18);
      const r3 = W * 0.35;
      const grad3 = context.createRadialGradient(gx3, gy3, 0, gx3, gy3, r3);
      grad3.addColorStop(0, `rgba(${pale[0]}, ${pale[1]}, ${pale[2]}, 0.032)`);
      grad3.addColorStop(0.6, `rgba(${warm[0]}, ${warm[1]}, ${warm[2]}, 0.010)`);
      grad3.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = grad3;
      context.fillRect(0, 0, W, H);

      // ── Grid with subtle traveling light ──
      const breath = 0.88 + 0.12 * Math.sin(t * 0.9 + drift.p1);
      context.lineCap = "round";
      context.lineWidth = lineWidth;

      function wave(x: number, y: number): number {
        const nx = x / (W || 1);
        const ny = y / (H || 1);
        const w1 = Math.sin(nx * 3.5 + ny * 2.2 + t * 0.7 + drift.p2) * 0.5 + 0.5;
        const w2 = Math.sin(nx * 1.8 - ny * 3.0 + t * 0.5 + drift.p3) * 0.5 + 0.5;
        return 0.70 + 0.30 * (w1 * 0.6 + w2 * 0.4);
      }

      for (let r = 0; r <= rows; r++) {
        const y = offsetY + r * cell;
        const wv = wave(W * 0.5, y);
        const a = lineAlpha * breath * wv * vignette(W * 0.5, y);
        if (a < 0.005) continue;
        context.beginPath();
        context.moveTo(offsetX, y);
        context.lineTo(offsetX + cols * cell, y);
        context.strokeStyle = `rgba(${lineColor}, ${a.toFixed(4)})`;
        context.stroke();
      }

      for (let c = 0; c <= cols; c++) {
        const x = offsetX + c * cell;
        const wv = wave(x, H * 0.5);
        const a = lineAlpha * breath * wv * vignette(x, H * 0.5);
        if (a < 0.005) continue;
        context.beginPath();
        context.moveTo(x, offsetY);
        context.lineTo(x, offsetY + rows * cell);
        context.strokeStyle = `rgba(${lineColor}, ${a.toFixed(4)})`;
        context.stroke();
      }

      // ── Intersection nodes ──
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const nx = offsetX + c * cell;
          const ny = offsetY + r * cell;
          const wv = wave(nx, ny);
          const a = nodeAlpha * breath * wv * vignette(nx, ny);
          if (a < 0.008) continue;
          context.beginPath();
          context.arc(nx, ny, nodeRadius, 0, Math.PI * 2);
          context.fillStyle = `rgba(${nodeColor}, ${a.toFixed(4)})`;
          context.fill();
        }
      }
    }

    function tick(now: number) {
      raf = requestAnimationFrame(tick);
      if (now - lastFrame < 50) return;
      lastFrame = now;
      paint(now);
    }

    if (reduced) {
      paint(t0 + 4000);
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [config]);

  return (
    <div className={`${className}-atm`} aria-hidden="true">
      <canvas ref={canvasRef} className={`${className}-atm__caustic`} />
      <div className={`${className}-atm__grain`} />
    </div>
  );
}
