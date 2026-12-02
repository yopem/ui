import type { ComponentProps } from "svelte"

import type Clipboard from "./clipboard.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Clipboard } from "./clipboard.svelte"

type ClipboardProps = ComponentProps<typeof Clipboard>

export type { ClipboardProps }
