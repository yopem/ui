import type { ComponentProps } from "svelte"

import type Link from "./link.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Link } from "./link.svelte"

type LinkProps = ComponentProps<typeof Link>

export type { LinkProps }
