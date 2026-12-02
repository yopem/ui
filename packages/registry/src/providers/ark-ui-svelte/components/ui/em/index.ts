import type { ComponentProps } from "svelte"

import type Em from "./em.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Em } from "./em.svelte"

type EmProps = ComponentProps<typeof Em>

export type { EmProps }
