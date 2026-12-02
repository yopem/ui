import type { ComponentProps } from "svelte"

import type VStack from "./v-stack.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as VStack } from "./v-stack.svelte"

type VStackProps = ComponentProps<typeof VStack>

export type { VStackProps }
