import { createContext } from "svelte"

import type { ResolvedTheme, Theme } from "./theme"

export interface ThemeContext {
  readonly resolvedTheme: ResolvedTheme
  readonly theme: Theme
  setTheme: (theme: Theme) => void
}

export const [useTheme, setThemeContext] = createContext<ThemeContext>()
