import type { ComponentProps } from "svelte"

import type Badge from "./badge.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Badge } from "./badge.svelte"

type BadgeProps = ComponentProps<typeof Badge>

export type { BadgeProps }
