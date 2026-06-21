import { createTheme } from "@mui/material";

const fontDisplay = '"Space Grotesk", "Inter", sans-serif';
const fontBody = '"Inter", sans-serif';
const fontMono = '"JetBrains Mono", monospace';

const shared = {
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: fontBody,
    h5: { fontFamily: fontDisplay, fontWeight: 700, letterSpacing: "-0.02em" },
    h6: { fontFamily: fontDisplay, fontWeight: 600, letterSpacing: "-0.01em" },
    subtitle1: { fontFamily: fontDisplay, fontWeight: 600 },
    button: { fontFamily: fontBody, fontWeight: 600, textTransform: "none" },
    caption: { fontFamily: fontMono },
  },
};

export const colors = {
  dark: {
    bg: "#0B0D12",
    surface: "#15181F",
    surface2: "#1D212B",
    border: "#272C38",
    text: "#E7E9EE",
    muted: "#8A8FA3",
    violet: "#7C5CFC",
    teal: "#2DD4BF",
    coral: "#FB7185",
    amber: "#FBBF24",
  },
  light: {
    bg: "#F4F4F8",
    surface: "#FFFFFF",
    surface2: "#ECEEF5",
    border: "#E1E3EC",
    text: "#191B22",
    muted: "#666B80",
    violet: "#6D4DF2",
    teal: "#0D9488",
    coral: "#E11D48",
    amber: "#D97706",
  },
};

export function buildTheme(mode) {
  const c = colors[mode];
  return createTheme({
    ...shared,
    palette: {
      mode,
      background: { default: c.bg, paper: c.surface },
      primary: { main: c.violet },
      success: { main: c.teal },
      error: { main: c.coral },
      warning: { main: c.amber },
      text: { primary: c.text, secondary: c.muted },
      divider: c.border,
    },
  });
}

export const fonts = { fontDisplay, fontBody, fontMono };
