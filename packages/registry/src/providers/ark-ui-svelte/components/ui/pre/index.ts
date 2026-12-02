import type { ComponentProps } from "svelte"

import type Pre from "./pre.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Pre } from "./pre.svelte"

type PreProps = ComponentProps<typeof Pre>

export type { PreProps }
