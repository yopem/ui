import type { ComponentProps } from "svelte"

import type Center from "./center.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Center } from "./center.svelte"

type CenterProps = ComponentProps<typeof Center>

export type { CenterProps }
