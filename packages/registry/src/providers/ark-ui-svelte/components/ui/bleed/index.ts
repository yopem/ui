import type { ComponentProps } from "svelte"

import type Bleed from "./bleed.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Bleed } from "./bleed.svelte"

type BleedProps = ComponentProps<typeof Bleed>

export type { BleedProps }
