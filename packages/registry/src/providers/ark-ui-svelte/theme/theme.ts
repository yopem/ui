export type Theme = "dark" | "light" | "system"

export type ResolvedTheme = Exclude<Theme, "system">

export const STORAGE_KEY = "yopem-ui-theme"

export const MEDIA_QUERY = "(prefers-color-scheme: dark)"

export function isTheme(value: unknown): value is Theme {
  return value === "system" || value === "light" || value === "dark"
}

export interface ThemeOptions {
  defaultTheme?: Theme
  storageKey?: string
}

export function createThemeScript({
  defaultTheme = "system",
  storageKey = STORAGE_KEY,
}: ThemeOptions = {}) {
  const options = JSON.stringify({
    defaultTheme,
    storageKey,
    media: MEDIA_QUERY,
  }).replaceAll("<", "\\u003c")

  return `(()=>{const c=${options};let t=c.defaultTheme;try{const s=localStorage.getItem(c.storageKey);if(s==="light"||s==="dark"||s==="system")t=s}catch{}document.documentElement.dataset.theme=t==="system"?(matchMedia(c.media).matches?"dark":"light"):t})()`
}
