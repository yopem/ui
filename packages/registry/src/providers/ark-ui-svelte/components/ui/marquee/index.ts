import type { ComponentProps } from "svelte"

import type Marquee from "./marquee.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Marquee } from "./marquee.svelte"

type MarqueeProps = ComponentProps<typeof Marquee>

export type { MarqueeProps }
