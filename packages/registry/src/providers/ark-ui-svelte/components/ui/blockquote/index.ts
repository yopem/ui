import type { ComponentProps } from "svelte"

import type Blockquote from "./blockquote.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Blockquote } from "./blockquote.svelte"

type BlockquoteProps = ComponentProps<typeof Blockquote>

export type { BlockquoteProps }
