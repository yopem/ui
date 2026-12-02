import type { ComponentProps } from "svelte"

import type AbsoluteCenter from "./absolute-center.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as AbsoluteCenter } from "./absolute-center.svelte"

type AbsoluteCenterProps = ComponentProps<typeof AbsoluteCenter>

export type { AbsoluteCenterProps }

export type { AbsoluteCenterAxis } from "./types"
