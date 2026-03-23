export const colors = {
  dark: "#0A0A0A",
  softDark: "#111111",
  white: "#FFFFFF",
  warm: "#F7F7F5",
  surfaceDark: "#141414",
  surfaceLight: "#FAFAF8",
  accent: "#4F7CFF",
  accent2: "#7B61FF",
  indigo: "#5B5BD6",
  block: "#E4E4E7",
} as const;

export const ease = {
  out: "cubic-bezier(0.16, 1, 0.3, 1)",
  smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

export const duration = {
  fast: 200,
  normal: 320,
  reveal: 400,
  slow: 600,
} as const;
