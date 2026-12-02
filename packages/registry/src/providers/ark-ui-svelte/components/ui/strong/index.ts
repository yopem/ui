import type { ComponentProps } from "svelte"

import type Strong from "./strong.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Strong } from "./strong.svelte"

type StrongProps = ComponentProps<typeof Strong>

export type { StrongProps }
