import type { ComponentProps } from "svelte"

import type AspectRatio from "./aspect-ratio.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as AspectRatio } from "./aspect-ratio.svelte"

type AspectRatioProps = ComponentProps<typeof AspectRatio>

export type { AspectRatioProps }
