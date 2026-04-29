"use client";

import { CausticAtmosphere, type LatticeConfig } from "@/components/home/caustic-atmosphere";

// Build — structured, precise, cooler undertone
const BUILD_CONFIG: LatticeConfig = {
  cell:       170,
  lineColor:  "128, 125, 158",
  nodeColor:  "185, 175, 162",
  lineAlpha:  0.039,
  nodeAlpha:  0.055,
  nodeRadius: 1.21,
  lineWidth:  0.5,
  warm:       [178, 152, 105],
  cool:       [72,  68,  158],
  pale:       [212, 205, 192],
  drift:      { p1: 1.0, p2: 6.2, p3: 3.8 },
  warmAlpha:  0.075,
  coolAlpha:  0.080,
};

export function BuildHeroAtmosphere() {
  return <CausticAtmosphere config={BUILD_CONFIG} className="hero-caustic" />;
}
