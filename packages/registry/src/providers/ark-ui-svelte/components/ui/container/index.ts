import type { ComponentProps } from "svelte"

import type Container from "./container.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Container } from "./container.svelte"

type ContainerProps = ComponentProps<typeof Container>

export type { ContainerProps }
