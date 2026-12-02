import type { ComponentProps } from "svelte"

import type Rating from "./rating.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Rating } from "./rating.svelte"

type RatingProps = ComponentProps<typeof Rating>

export type { RatingProps }
