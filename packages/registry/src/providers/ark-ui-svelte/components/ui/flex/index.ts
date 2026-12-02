import type { ComponentProps } from "svelte"

import type Flex from "./flex.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Flex } from "./flex.svelte"

type FlexProps = ComponentProps<typeof Flex>

export type { FlexProps }
