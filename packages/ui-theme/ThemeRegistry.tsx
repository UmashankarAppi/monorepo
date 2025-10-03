"use client";

import * as React from "react";
import { CssBaseline } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { lightTheme, darkTheme } from "./theme";
import type { Theme } from "@mui/material/styles";

interface ThemeRegistryProps {
  children: React.ReactNode;
  theme?: Theme;
}

export function ThemeRegistry({ children, theme = lightTheme }: ThemeRegistryProps) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
