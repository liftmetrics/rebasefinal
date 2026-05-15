"use client";

import { useEffect, useRef } from "react";

/**
 * Homepage Hero — "Obsidian Lattice"
 *
 * Wide-spaced structural guides etched into dark glass. The guide system
 * stays quiet while slow-drifting ambient light catches a few edges over time.
 */

const CELL = 280;
const LINE_ALPHA = 0.034;
const NODE_ALPHA = 0.052;
const NODE_RADIUS = 1.1;
const MAJOR_VERTICAL_LINES = 6;
const MAJOR_LINE_ALPHA = 0.018;

const LINE_COLOR = "140, 132, 155";
const NODE_COLOR = "195, 182, 158";

const AMBIENT_WARM = [185, 158, 105];
const AMBIENT_COOL = [72, 68, 148];
const AMBIENT_PALE = [220, 212, 195];

export function HomepageHeroAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const canvasEl = canvas;
    const ctx = canvasEl.getContext("2d", { alpha: true });
    if (!ctx) return;
    const context = ctx;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0;
    let raf = 0;
    let lastFrame = 0;
    const t0 = performance.now();

    // Pre-computed grid geometry — only updates on resize
    let cols = 0, rows = 0, offsetX = 0, offsetY = 0;

    function resize() {
      const rect = canvasEl.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasEl.width = Math.ceil(W * dpr);
      canvasEl.height = Math.ceil(H * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(W / CELL) + 2;
      rows = Math.ceil(H / CELL) + 2;
      offsetX = -((cols * CELL - W) * 0.5);
      offsetY = -((rows * CELL - H) * 0.5);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvasEl);

    function vignette(x: number, y: number): number {
      const ex = Math.min(x / W, 1 - x / W) * 4.0;
      const ey = Math.min(y / H, 1 - y / H) * 4.0;
      return Math.min(1, ex) * Math.min(1, ey);
    }

    function paint(now: number) {
      if (W < 1 || H < 1) return;
      const t = (now - t0) * 0.00004;

      context.clearRect(0, 0, W, H);

      // ── Ambient light wash — drifts slowly across the structural guides ──
      const gx1 = W * (0.28 + Math.sin(t * 0.5) * 0.12);
      const gy1 = H * (0.42 + Math.cos(t * 0.35) * 0.14);
      const r1 = W * (0.58 + Math.sin(t * 0.25) * 0.08);
      const grad1 = context.createRadialGradient(gx1, gy1, 0, gx1, gy1, r1);
      grad1.addColorStop(0, `rgba(${AMBIENT_WARM[0]}, ${AMBIENT_WARM[1]}, ${AMBIENT_WARM[2]}, 0.159)`);
      grad1.addColorStop(0.45, `rgba(${AMBIENT_PALE[0]}, ${AMBIENT_PALE[1]}, ${AMBIENT_PALE[2]}, 0.063)`);
      grad1.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = grad1;
      context.fillRect(0, 0, W, H);

      const gx2 = W * (0.74 + Math.cos(t * 0.42) * 0.10);
      const gy2 = H * (0.58 + Math.sin(t * 0.30) * 0.12);
      const r2 = W * (0.54 + Math.cos(t * 0.2) * 0.08);
      const grad2 = context.createRadialGradient(gx2, gy2, 0, gx2, gy2, r2);
      grad2.addColorStop(0, `rgba(${AMBIENT_COOL[0]}, ${AMBIENT_COOL[1]}, ${AMBIENT_COOL[2]}, 0.126)`);
      grad2.addColorStop(0.5, `rgba(${AMBIENT_COOL[0]}, ${AMBIENT_COOL[1]}, ${AMBIENT_COOL[2]}, 0.049)`);
      grad2.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = grad2;
      context.fillRect(0, 0, W, H);

      const gx3 = W * (0.50 + Math.sin(t * 0.6 + 2.0) * 0.15);
      const gy3 = H * (0.35 + Math.cos(t * 0.45 + 1.2) * 0.18);
      const r3 = W * 0.42;
      const grad3 = context.createRadialGradient(gx3, gy3, 0, gx3, gy3, r3);
      grad3.addColorStop(0, `rgba(${AMBIENT_PALE[0]}, ${AMBIENT_PALE[1]}, ${AMBIENT_PALE[2]}, 0.092)`);
      grad3.addColorStop(0.6, `rgba(${AMBIENT_WARM[0]}, ${AMBIENT_WARM[1]}, ${AMBIENT_WARM[2]}, 0.032)`);
      grad3.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = grad3;
      context.fillRect(0, 0, W, H);

      // ── Spaced guide system with subtle traveling light ──
      const breath = 0.88 + 0.12 * Math.sin(t * 0.9);
      context.lineCap = "round";
      context.lineWidth = 0.5;

      // Slow diagonal wave across the guides — light sweeping across glass
      function wave(x: number, y: number): number {
        const nx = x / (W || 1);
        const ny = y / (H || 1);
        const w1 = Math.sin(nx * 3.5 + ny * 2.2 + t * 0.7) * 0.5 + 0.5;
        const w2 = Math.sin(nx * 1.8 - ny * 3.0 + t * 0.5 + 1.8) * 0.5 + 0.5;
        return 0.70 + 0.30 * (w1 * 0.6 + w2 * 0.4);
      }

      // Larger architectural guides: six quiet verticals, with sparse horizontal companions.
      context.lineWidth = 0.55;
      for (let i = 1; i <= MAJOR_VERTICAL_LINES; i++) {
        const x = (W * i) / (MAJOR_VERTICAL_LINES + 1);
        const a = MAJOR_LINE_ALPHA * breath * wave(x, H * 0.42) * vignette(x, H * 0.5);
        if (a < 0.004) continue;

        const stroke = context.createLinearGradient(x, 0, x, H);
        stroke.addColorStop(0, `rgba(${LINE_COLOR}, 0)`);
        stroke.addColorStop(0.18, `rgba(${LINE_COLOR}, ${(a * 0.62).toFixed(4)})`);
        stroke.addColorStop(0.48, `rgba(${LINE_COLOR}, ${a.toFixed(4)})`);
        stroke.addColorStop(0.82, `rgba(${LINE_COLOR}, ${(a * 0.48).toFixed(4)})`);
        stroke.addColorStop(1, `rgba(${LINE_COLOR}, 0)`);

        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, H);
        context.strokeStyle = stroke;
        context.stroke();
      }

      const majorGap = W / (MAJOR_VERTICAL_LINES + 1);
      const horizontalLines = Math.max(2, Math.min(4, Math.floor(H / majorGap)));
      for (let i = 1; i <= horizontalLines; i++) {
        const y = (H * i) / (horizontalLines + 1);
        const a = MAJOR_LINE_ALPHA * 0.72 * breath * wave(W * 0.48, y) * vignette(W * 0.5, y);
        if (a < 0.004) continue;

        const stroke = context.createLinearGradient(0, y, W, y);
        stroke.addColorStop(0, `rgba(${LINE_COLOR}, 0)`);
        stroke.addColorStop(0.16, `rgba(${LINE_COLOR}, ${(a * 0.52).toFixed(4)})`);
        stroke.addColorStop(0.5, `rgba(${LINE_COLOR}, ${a.toFixed(4)})`);
        stroke.addColorStop(0.84, `rgba(${LINE_COLOR}, ${(a * 0.42).toFixed(4)})`);
        stroke.addColorStop(1, `rgba(${LINE_COLOR}, 0)`);

        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(W, y);
        context.strokeStyle = stroke;
        context.stroke();
      }

      context.lineWidth = 0.5;

      for (let r = 0; r <= rows; r++) {
        const y = offsetY + r * CELL;
        const wv = wave(W * 0.5, y);
        const a = LINE_ALPHA * breath * wv * vignette(W * 0.5, y);
        if (a < 0.005) continue;
        context.beginPath();
        context.moveTo(offsetX, y);
        context.lineTo(offsetX + cols * CELL, y);
        context.strokeStyle = `rgba(${LINE_COLOR}, ${a.toFixed(4)})`;
        context.stroke();
      }

      for (let c = 0; c <= cols; c++) {
        const x = offsetX + c * CELL;
        const wv = wave(x, H * 0.5);
        const a = LINE_ALPHA * breath * wv * vignette(x, H * 0.5);
        if (a < 0.005) continue;
        context.beginPath();
        context.moveTo(x, offsetY);
        context.lineTo(x, offsetY + rows * CELL);
        context.strokeStyle = `rgba(${LINE_COLOR}, ${a.toFixed(4)})`;
        context.stroke();
      }

      // ── Intersection nodes ──
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const nx = offsetX + c * CELL;
          const ny = offsetY + r * CELL;
          const wv = wave(nx, ny);
          const a = NODE_ALPHA * breath * wv * vignette(nx, ny);
          if (a < 0.008) continue;

          context.beginPath();
          context.arc(nx, ny, NODE_RADIUS, 0, Math.PI * 2);
          context.fillStyle = `rgba(${NODE_COLOR}, ${a.toFixed(4)})`;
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
  }, []);

  return (
    <div className="hp-atm" aria-hidden="true">
      <canvas ref={canvasRef} className="hp-atm__caustic" />
      <div className="hp-atm__grain" />
    </div>
  );
}
