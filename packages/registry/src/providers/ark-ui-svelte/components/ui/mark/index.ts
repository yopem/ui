import type { ComponentProps } from "svelte"

import type Mark from "./mark.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Mark } from "./mark.svelte"

type MarkProps = ComponentProps<typeof Mark>

export type { MarkProps }
