import type { ComponentProps } from "svelte"

import type ThemeToggle from "./theme-toggle.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as ThemeToggle } from "./theme-toggle.svelte"

export { default as ThemeSwitcher } from "./theme-switcher.svelte"

type ThemeControlProps = Pick<
  ComponentProps<typeof ThemeToggle>,
  "class" | "disabled"
>

export type { ThemeControlProps }
