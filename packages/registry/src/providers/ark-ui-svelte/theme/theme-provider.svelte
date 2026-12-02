<script lang="ts">
  import { onMount, type Snippet } from "svelte"

  import { setThemeContext } from "./theme-context"
  import {
    isTheme,
    MEDIA_QUERY,
    STORAGE_KEY,
    type ResolvedTheme,
    type Theme,
    type ThemeOptions,
  } from "./theme"

  let {
    children,
    defaultTheme = "system",
    storageKey = STORAGE_KEY,
  }: ThemeOptions & { children?: Snippet } = $props()

  let systemTheme = $state<ResolvedTheme>("light")

  let preference = $state<Theme>()

  let ready = $state(false)

  const theme = $derived(preference ?? defaultTheme)

  const resolvedTheme = $derived(theme === "system" ? systemTheme : theme)

  function setTheme(next: Theme) {
    preference = next

    try {
      localStorage.setItem(storageKey, next)
    } catch {
      return
    }
  }

  function readPreference(key: string) {
    try {
      const value = localStorage.getItem(key)
      preference = isTheme(value) ? value : undefined
    } catch {
      preference = undefined
    }
  }

  onMount(() => {
    const media = window.matchMedia(MEDIA_QUERY)

    function updateSystemTheme() {
      systemTheme = media.matches ? "dark" : "light"
    }

    function updateStorage(event: StorageEvent) {
      if (event.key === storageKey || event.key === null)
        readPreference(storageKey)
    }

    updateSystemTheme()
    media.addEventListener("change", updateSystemTheme)
    window.addEventListener("storage", updateStorage)
    ready = true

    return () => {
      media.removeEventListener("change", updateSystemTheme)
      window.removeEventListener("storage", updateStorage)
    }
  })

  $effect.pre(() => {
    if (ready) readPreference(storageKey)
  })

  $effect(() => {
    if (ready) document.documentElement.dataset.theme = resolvedTheme
  })

  setThemeContext({
    get theme() {
      return theme
    },
    get resolvedTheme() {
      return resolvedTheme
    },
    setTheme,
  })
</script>

{@render children?.()}
