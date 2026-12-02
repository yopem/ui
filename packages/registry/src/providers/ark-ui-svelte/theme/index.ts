import type { ResolvedTheme } from "./theme"

export { default as ThemeProvider } from "./theme-provider.svelte"

export { default as ThemeScript } from "./theme-script.svelte"

export { useTheme, type ThemeContext } from "./theme-context"

export {
  MEDIA_QUERY,
  STORAGE_KEY,
  type ResolvedTheme,
  type Theme,
  type ThemeOptions,
} from "./theme"

export function getRootThemeProps(theme: ResolvedTheme = "light") {
  return { "data-theme": theme }
}
