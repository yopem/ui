import type { ComponentProps } from "svelte"
import type { SvelteHTMLElements } from "svelte/elements"

import type Box from "./box.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Box } from "./box.svelte"

type BoxProps = ComponentProps<typeof Box>

type BoxElement = keyof SvelteHTMLElements

export type { BoxProps, BoxElement }
