import type { ComponentProps } from "svelte"

import type Float from "./float.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Float } from "./float.svelte"

type FloatProps = ComponentProps<typeof Float>

export type { FloatProps }

export type { FloatPlacement } from "./types"
