import type { ComponentProps } from "svelte"

import type Grid from "./grid.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Grid } from "./grid.svelte"

type GridProps = ComponentProps<typeof Grid>

export type { GridProps }
