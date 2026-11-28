export const colors = {
  canvas: "#F7F8FA",
  surface: "#FFFFFF",
  ink: "#172033",
  muted: "#667085",
  line: "#E4E7EC",
  brand: "#2447A8",
  brandHover: "#1B3785",
  brandSoft: "#E8EEFC",
} as const;

export const cssColorVariables = {
  "--color-canvas": colors.canvas,
  "--color-surface": colors.surface,
  "--color-ink": colors.ink,
  "--color-muted": colors.muted,
  "--color-line": colors.line,
  "--color-brand": colors.brand,
  "--color-brand-hover": colors.brandHover,
  "--color-brand-soft": colors.brandSoft,
} as const;
