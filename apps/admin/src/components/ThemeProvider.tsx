"use client";

import * as React from "react";
import { lightTheme, darkTheme, ThemeRegistry } from "@themeshare/ui-theme";

type Mode = "light" | "dark";

const ThemeModeContext = React.createContext<{
  mode: Mode;
  toggleMode: () => void;
}>({
  mode: "light",
  toggleMode: () => {},
});

export function AdminThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = React.useState<Mode>("light");

  React.useEffect(() => {
    const stored = localStorage.getItem("admin-theme-mode") as Mode;
    if (stored) setMode(stored);
  }, []);

  const toggleMode = () => {
    setMode(prev => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("admin-theme-mode", next);
      return next;
    });
  };

  return (
    <ThemeModeContext.Provider value={{ mode, toggleMode }}>
      <ThemeRegistry theme={mode === "light" ? lightTheme : darkTheme}>
        {children}
      </ThemeRegistry>
    </ThemeModeContext.Provider>
  );
}

export const useAdminThemeMode = () => React.useContext(ThemeModeContext);