import type { ComponentProps } from "svelte"

import type Stack from "./stack.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Stack } from "./stack.svelte"

type StackProps = ComponentProps<typeof Stack>

export type { StackProps }
