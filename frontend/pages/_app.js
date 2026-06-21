import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/globals.css";

import { ThemeProvider, CssBaseline } from "@mui/material";
import { AnimatePresence } from "framer-motion";
import { buildTheme } from "../styles/theme";
import { ColorModeProvider, useColorMode } from "../styles/ColorModeContext";

function ThemedApp({ Component, pageProps }) {
  const { mode } = useColorMode();
  const theme = buildTheme(mode);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AnimatePresence mode="wait" initial={false}>
        <Component {...pageProps} key={mode} />
      </AnimatePresence>
    </ThemeProvider>
  );
}

export default function MyApp(props) {
  return (
    <ColorModeProvider>
      <ThemedApp {...props} />
    </ColorModeProvider>
  );
}
