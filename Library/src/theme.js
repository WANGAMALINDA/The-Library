// The Library Coffee Shop — design tokens
// Palette: worn leather, espresso, and aged paper. Signature motif is the
// card-catalog: Dewey-style numbers as section markers, bookmark-ribbon
// underlines, and index-card menu items.

export const color = {
  bg: "#17120F",        // espresso near-black
  bgAlt: "#1E1712",      // slightly lifted panel background
  panel: "#241B15",      // card panel
  panelLine: "#3A2C20",  // hairline / border on dark panels
  accent: "#C4793B",     // copper / crema
  accentLight: "#E7A868",
  accentDeep: "#8C4E22",
  cream: "#F3E9D6",      // aged paper
  creamDim: "#D9CBB4",
  textMuted: "#B3A18C",
  textFaint: "#8A7A67",
  ribbon: "#7A2E2A",     // bookmark ribbon red
};

export const font = {
  display: "'Fraunces', 'Georgia', serif",
  body: "'Work Sans', 'Helvetica Neue', Arial, sans-serif",
  mono: "'Space Mono', 'Courier New', monospace",
};

export const fontLinkHref =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=Work+Sans:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap";

export const eyebrow = {
  fontFamily: font.mono,
  fontSize: "12px",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: color.accentLight,
};

export const container = {
  maxWidth: "1180px",
  margin: "0 auto",
  padding: "0 32px",
};

export const button = {
  primary: {
    display: "inline-block",
    fontFamily: font.mono,
    fontSize: "13px",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: color.bg,
    background: color.accent,
    border: "none",
    padding: "14px 28px",
    borderRadius: "2px",
    cursor: "pointer",
    textDecoration: "none",
  },
  ghost: {
    display: "inline-block",
    fontFamily: font.mono,
    fontSize: "13px",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: color.cream,
    background: "transparent",
    border: `1px solid ${color.panelLine}`,
    padding: "13px 27px",
    borderRadius: "2px",
    cursor: "pointer",
    textDecoration: "none",
  },
};

// A "call number" set — real-ish Dewey Decimal ranges tied to what's being
// labeled, used in place of generic 01/02/03 markers.
export const callNumbers = {
  coffee: "641.3",      // food & drink
  hospitality: "647.9",
  stories: "813.4",     // American fiction, used loosely for "stories"
  community: "302.1",
  events: "394.1",
  reading: "028.9",
};
