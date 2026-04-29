"use client";

import { useEffect, useRef } from "react";

/**
 * MethodGrid — canvas-rendered grid with a slow Gaussian magnetic
 * cursor attraction effect.
 *
 * How the physics work:
 *   Each grid line's position is displaced by a Gaussian kernel centred
 *   on the cursor.  Lines on both sides of the cursor are pulled *toward*
 *   it, so the grid compresses in the area around where the cursor lands.
 *
 *   displacement(line, cursor) = -(line − cursor) · strength · e^(−d²/2σ²)
 *
 *   · σ (SIGMA)    — radius of influence (~220 px)
 *   · strength     — how far lines move (kept low for subtlety)
 *   · LERP         — how quickly the "magnetic" smooth-cursor catches the
 *                    real cursor (0.018 ≈ ~1.5 s to 90 % of target = very
 *                    premium, unhurried feel)
 *
 * On cursor enter   → smooth cursor teleports to current position so the
 *                     effect appears immediately, then follows slowly.
 * On cursor leave   → smooth cursor drifts to off-screen; displacement
 *                     fades to zero as distance → ∞.
 * prefers-reduced-motion → static grid only, no animation.
 */

const GRID     = 40;    // cell size in CSS px (matches original CSS grid)
const SIGMA    = 220;   // Gaussian radius of influence (CSS px)
const STRENGTH = 0.048; // pull factor — keep this low for subtlety
const LERP     = 0.018; // lerp rate per frame at 60 fps

function gaussPull(linePos: number, cursorPos: number): number {
  const d = linePos - cursorPos;
  const t = d / SIGMA;
  return -d * STRENGTH * Math.exp(-0.5 * t * t);
}

export function MethodGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const canvasEl = canvas;

    const ctx = canvasEl.getContext("2d");
    if (!ctx) return;
    const context = ctx;

    const DPR = window.devicePixelRatio || 1;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let logW = 0;
    let logH = 0;
    let raf  = 0;

    // Cursor tracking
    let active = false;
    const cursor = { x: 0, y: 0 };
    const smooth = { x: -9999, y: -9999 };
    const prev   = { x: -9999, y: -9999 };

    /* ── Resize ─────────────────────────────────────────────────── */
    function resize() {
      const rect = canvasEl.getBoundingClientRect();
      logW = rect.width;
      logH = rect.height;
      canvasEl.width  = logW * DPR;
      canvasEl.height = logH * DPR;
      context.resetTransform();
      context.scale(DPR, DPR);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvasEl);

    /* ── Render ─────────────────────────────────────────────────── */
    function drawGrid(smX: number, smY: number) {
      context.clearRect(0, 0, logW, logH);
      context.strokeStyle = "rgba(255,255,255,0.04)";
      context.lineWidth   = 1;
      context.beginPath();

      const off = smX < -100; // cursor is off-screen → no distortion

      // Centre the grid within the section (mirrors original CSS background-position: center)
      const ox = (logW % GRID) / 2;
      const oy = (logH % GRID) / 2;

      // Vertical lines
      for (let x = -ox; x <= logW + GRID; x += GRID) {
        const disp = off ? 0 : gaussPull(x, smX);
        context.moveTo(x + disp, 0);
        context.lineTo(x + disp, logH);
      }

      // Horizontal lines
      for (let y = -oy; y <= logH + GRID; y += GRID) {
        const disp = off ? 0 : gaussPull(y, smY);
        context.moveTo(0, y + disp);
        context.lineTo(logW, y + disp);
      }

      context.stroke();
    }

    /* ── Animation loop ─────────────────────────────────────────── */
    function tick() {
      const tx = active ? cursor.x : -9999;
      const ty = active ? cursor.y : -9999;

      smooth.x += (tx - smooth.x) * LERP;
      smooth.y += (ty - smooth.y) * LERP;

      // Only redraw when smooth cursor has moved meaningfully
      if (Math.abs(smooth.x - prev.x) > 0.08 || Math.abs(smooth.y - prev.y) > 0.08) {
        drawGrid(smooth.x, smooth.y);
        prev.x = smooth.x;
        prev.y = smooth.y;
      }

      raf = requestAnimationFrame(tick);
    }

    /* ── Event handlers ─────────────────────────────────────────── */
    const section = canvas.closest("section") as HTMLElement | null;

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      cursor.x = e.clientX - rect.left;
      cursor.y = e.clientY - rect.top;

      if (!active) {
        // Teleport smooth to cursor on first entry so effect is instant
        smooth.x = cursor.x;
        smooth.y = cursor.y;
        active   = true;
      }
    };

    const onLeave = () => { active = false; };

    section?.addEventListener("mousemove",  onMove,  { passive: true });
    section?.addEventListener("mouseleave", onLeave);

    /* ── Initialise ─────────────────────────────────────────────── */
    drawGrid(-9999, -9999); // static grid on first paint

    if (!reduced) {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      section?.removeEventListener("mousemove",  onMove);
      section?.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-[5] w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
