import type { ComponentProps } from "svelte"

import type Highlight from "./highlight.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Highlight } from "./highlight.svelte"

type HighlightProps = ComponentProps<typeof Highlight>

export type { HighlightProps }
