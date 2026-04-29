"use client";

import { CausticAtmosphere, type LatticeConfig } from "./caustic-atmosphere";

// Growth — open, expansive, warm-dominant
const GROWTH_CONFIG: LatticeConfig = {
  cell:       220,
  lineColor:  "155, 142, 120",
  nodeColor:  "200, 185, 155",
  lineAlpha:  0.042,
  nodeAlpha:  0.061,
  nodeRadius: 1.32,
  lineWidth:  0.5,
  warm:       [195, 165, 108],
  cool:       [68,  72,  140],
  pale:       [225, 215, 198],
  drift:      { p1: 2.0, p2: 4.5, p3: 7.2 },
  warmAlpha:  0.091,
  coolAlpha:  0.058,
};

// About — balanced, refined
const ABOUT_CONFIG: LatticeConfig = {
  cell:       190,
  lineColor:  "135, 128, 148",
  nodeColor:  "188, 178, 162",
  lineAlpha:  0.044,
  nodeAlpha:  0.064,
  nodeRadius: 1.21,
  lineWidth:  0.5,
  warm:       [180, 155, 110],
  cool:       [78,  75,  155],
  pale:       [218, 210, 195],
  drift:      { p1: 4.8, p2: 1.2, p3: 9.0 },
  warmAlpha:  0.080,
  coolAlpha:  0.069,
};

// Contact — intimate, warm, quiet
const CONTACT_CONFIG: LatticeConfig = {
  cell:       180,
  lineColor:  "148, 138, 128",
  nodeColor:  "192, 175, 150",
  lineAlpha:  0.039,
  nodeAlpha:  0.055,
  nodeRadius: 1.1,
  lineWidth:  0.5,
  warm:       [190, 160, 112],
  cool:       [75,  70,  145],
  pale:       [215, 208, 192],
  drift:      { p1: 8.0, p2: 3.4, p3: 0.6 },
  warmAlpha:  0.083,
  coolAlpha:  0.053,
};

type PageVariant = "growth" | "about" | "contact";

const CONFIGS: Record<PageVariant, LatticeConfig> = {
  growth:  GROWTH_CONFIG,
  about:   ABOUT_CONFIG,
  contact: CONTACT_CONFIG,
};

export function HomeHeroAtmosphere({ variant = "about" }: { variant?: PageVariant }) {
  return <CausticAtmosphere config={CONFIGS[variant]} className="hero-caustic" />;
}
