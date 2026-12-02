import type { ComponentProps } from "svelte"

import type HStack from "./h-stack.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as HStack } from "./h-stack.svelte"

type HStackProps = ComponentProps<typeof HStack>

export type { HStackProps }
