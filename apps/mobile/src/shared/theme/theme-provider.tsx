import { usePrefs } from "@/shared/store/prefs";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useColorScheme } from "react-native";
import { dark, light, type Colors } from "./colors";

interface ThemeProviderProps {
  children: ReactNode;
}

export type Scheme = "light" | "dark";

export interface Theme {
  scheme: Scheme;
  colors: Colors;
}

const ThemeContext = createContext<Theme>({ scheme: "dark", colors: dark });

export function ThemeProvider({ children }: ThemeProviderProps) {
  const system = useColorScheme();
  const preference = usePrefs((state) => state.theme);
  const scheme: Scheme =
    preference === "system"
      ? system === "light"
        ? "light"
        : "dark"
      : preference;
  const theme = useMemo<Theme>(
    () => ({ scheme, colors: scheme === "dark" ? dark : light }),
    [scheme],
  );
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

export const useColors = () => useContext(ThemeContext).colors;

export function makeStyles<T>(factory: (colors: Colors, scheme: Scheme) => T) {
  return function useStyles(): T {
    const { colors, scheme } = useTheme();
    return useMemo(() => factory(colors, scheme), [colors, scheme]);
  };
}
