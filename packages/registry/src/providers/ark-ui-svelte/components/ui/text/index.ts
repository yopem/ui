import type { ComponentProps } from "svelte"

import type Text from "./text.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Text } from "./text.svelte"

type TextProps = ComponentProps<typeof Text>

export type { TextProps }
