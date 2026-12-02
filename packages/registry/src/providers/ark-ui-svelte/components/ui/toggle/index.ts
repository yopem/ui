import type { ComponentProps } from "svelte"

import type Toggle from "./toggle.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Toggle } from "./toggle.svelte"

export { Toggle as TogglePrimitive } from "@ark-ui/svelte/toggle"

type ToggleVariantProps = Pick<
  ComponentProps<typeof Toggle>,
  "class" | "size" | "variant"
>

export type { ToggleVariantProps }
