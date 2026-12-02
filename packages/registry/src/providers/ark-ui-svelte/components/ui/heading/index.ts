import type { ComponentProps } from "svelte"

import type Heading from "./heading.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Heading } from "./heading.svelte"

type HeadingProps = ComponentProps<typeof Heading>

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6"

export type { HeadingProps, HeadingTag }
