import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ColorModeContext = createContext({ mode: "dark", toggleMode: () => {} });

export function ColorModeProvider({ children }) {
  const [mode, setMode] = useState("dark");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("task-manager-theme");
    if (stored === "light" || stored === "dark") setMode(stored);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem("task-manager-theme", mode);
    document.body.setAttribute("data-theme", mode);
  }, [mode, hydrated]);

  const value = useMemo(
    () => ({
      mode,
      toggleMode: () => setMode((prev) => (prev === "dark" ? "light" : "dark")),
    }),
    [mode]
  );

  return <ColorModeContext.Provider value={value}>{children}</ColorModeContext.Provider>;
}

export const useColorMode = () => useContext(ColorModeContext);
