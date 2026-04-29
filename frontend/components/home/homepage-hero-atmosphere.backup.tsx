"use client";

import { useEffect, useRef } from "react";

const RES = 4;
const TIME_SCALE = 0.00007;

// Palette — indigo-family cool aligned with accent #5B5BD6
const WARM  = [218, 180, 120];
const CREAM = [248, 238, 218];
const COOL  = [78,  80,  168];

// Multi-rate trailing glow — very slow, magnetic cursor response
const TRAIL = [
  { lerp: 0.006,  radius: 280, strength: 0.05 },
  { lerp: 0.0018, radius: 460, strength: 0.04 },
  { lerp: 0.0005, radius: 650, strength: 0.028 },
];

function cloudField(
  x: number, y: number, t: number
): number {
  const t1 = t * 0.40;
  const t2 = t * 0.28;
  const t3 = t * 0.18;
  const t4 = t * 0.12;

  // Homepage: large diagonal sweeps for a majestic, deep feel
  const drift1 = Math.sin((x + y) * 0.0008 + t1) * 4.0 + Math.cos(y * 0.001 + t2) * 2.6;
  const cloud1 = Math.sin(x * 0.0018 + drift1 + t2 * 0.4);

  const drift2 = Math.cos((x - y) * 0.0009 + t2) * 3.4 + Math.sin(x * 0.0011 + t1) * 2.0;
  const cloud2 = Math.sin(y * 0.0022 + drift2 + t1 * 0.3);

  // Slow vertical column — gives depth, distinct from Growth's horizontal flow
  const drift3 = Math.sin(y * 0.0006 + t3) * 3.8 + Math.cos(x * 0.0007 + t4) * 2.2;
  const cloud3 = Math.cos((x * 0.4 + y * 0.9) * 0.0014 + drift3 + t4 * 0.5) * 0.7;

  // Mid-scale variation
  const mid1 = Math.sin(x * 0.0045 + y * 0.0025 + t3 + Math.sin(y * 0.0035 + t2) * 1.6) * 0.35;
  const mid2 = Math.cos(x * 0.003 - y * 0.004 + t4 + Math.sin(x * 0.0025 + t3) * 1.3) * 0.25;

  // Fine wisp detail
  const wisp = Math.sin(
    (x * 0.6 + y * 0.7) * 0.005 + t3 +
    Math.sin((x * 0.4 - y * 0.5) * 0.004 + t4) * 2.0
  ) * 0.15;

  const raw = cloud1 * 0.38 + cloud2 * 0.32 + cloud3 * 0.30 + mid1 + mid2 + wisp;

  // +10% brightness, gentle glass-like contrast
  const v = Math.max(0, (raw + 1.9) * 0.31);
  return Math.pow(v, 1.35);
}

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

    let rW = 0, rH = 0, logW = 0, logH = 0;
    let imgData: ImageData;
    let raf = 0;
    let lastFrame = 0;
    const t0 = performance.now();

    let active = false;
    const cur = { x: 0, y: 0 };

    // Each trail point independently lerps toward cursor
    const trail = TRAIL.map(() => ({ x: 0, y: 0 }));

    function resize() {
      const rect = canvasEl.getBoundingClientRect();
      logW = rect.width;
      logH = rect.height;
      rW = Math.ceil(logW / RES);
      rH = Math.ceil(logH / RES);
      if (rW < 1 || rH < 1) return;
      canvasEl.width  = rW;
      canvasEl.height = rH;
      imgData = context.createImageData(rW, rH);
      const cx = logW * 0.5, cy = logH * 0.5;
      for (const tp of trail) { tp.x = cx; tp.y = cy; }
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvasEl);

    const section = canvasEl.closest("section");

    const onMove = (e: MouseEvent) => {
      const rect = canvasEl.getBoundingClientRect();
      cur.x = e.clientX - rect.left;
      cur.y = e.clientY - rect.top;
      if (!active) {
        active = true;
        for (const tp of trail) { tp.x = cur.x; tp.y = cur.y; }
      }
    };
    const onLeave = () => {
      active = false;
      cur.x = logW * 0.5;
      cur.y = logH * 0.5;
    };

    section?.addEventListener("mousemove", onMove, { passive: true });
    section?.addEventListener("mouseleave", onLeave);

    function paint(now: number) {
      if (rW < 1 || rH < 1) return;
      const t = (now - t0) * TIME_SCALE;

      const tx = active ? cur.x : logW * 0.5;
      const ty = active ? cur.y : logH * 0.5;

      // Update all trail points — each lerps at its own rate
      for (let i = 0; i < TRAIL.length; i++) {
        trail[i].x += (tx - trail[i].x) * TRAIL[i].lerp;
        trail[i].y += (ty - trail[i].y) * TRAIL[i].lerp;
      }

      const data = imgData.data;

      for (let py = 0; py < rH; py++) {
        const wy = (py / rH) * logH;
        // Softer vertical fade — less harsh top-to-bottom gradient
        const vFade = 0.35 + 0.65 * Math.min(1, (wy / logH) * 1.5);

        for (let px = 0; px < rW; px++) {
          const wx = (px / rW) * logW;
          let c = cloudField(wx, wy, t);

          // Accumulate continuous trailing glow from all trail points
          for (let i = 0; i < TRAIL.length; i++) {
            const dx = (wx - trail[i].x) / TRAIL[i].radius;
            const dy = (wy - trail[i].y) / TRAIL[i].radius;
            c += Math.exp(-(dx * dx + dy * dy)) * TRAIL[i].strength;
          }

          // Colour mapping — warm left, cream center, cool right
          const posT = wx / logW;
          const ww  = Math.max(0, 1 - posT * 1.8);
          const cw  = Math.max(0, (posT - 0.35) * 1.6);
          const crw = Math.exp(-((posT - 0.44) ** 2) / 0.07) * 0.55;
          const sum = ww + cw + crw + 0.001;

          const bri = c * vFade;

          const r = ((WARM[0] * ww + COOL[0] * cw + CREAM[0] * crw) / sum) * bri;
          const g = ((WARM[1] * ww + COOL[1] * cw + CREAM[1] * crw) / sum) * bri;
          const b = ((WARM[2] * ww + COOL[2] * cw + CREAM[2] * crw) / sum) * bri;

          const i = (py * rW + px) * 4;
          data[i]     = r > 255 ? 255 : r;
          data[i + 1] = g > 255 ? 255 : g;
          data[i + 2] = b > 255 ? 255 : b;
          data[i + 3] = bri * 248 > 255 ? 255 : bri * 248;
        }
      }

      context.putImageData(imgData, 0, 0);
    }

    function tick(now: number) {
      raf = requestAnimationFrame(tick);
      if (now - lastFrame < 33) return;
      lastFrame = now;
      paint(now);
    }

    if (reduced) {
      paint(t0 + 8000);
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      section?.removeEventListener("mousemove", onMove);
      section?.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="hp-atm" aria-hidden="true">
      <canvas ref={canvasRef} className="hp-atm__caustic" />
      <div className="hp-atm__grain" />
    </div>
  );
}
