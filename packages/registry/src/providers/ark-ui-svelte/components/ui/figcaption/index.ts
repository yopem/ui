import type { ComponentProps } from "svelte"

import type Figcaption from "./figcaption.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Figcaption } from "./figcaption.svelte"

type FigcaptionProps = ComponentProps<typeof Figcaption>

export type { FigcaptionProps }
