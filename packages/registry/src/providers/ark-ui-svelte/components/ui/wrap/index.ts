import type { ComponentProps } from "svelte"

import type Wrap from "./wrap.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Wrap } from "./wrap.svelte"

type WrapProps = ComponentProps<typeof Wrap>

export type { WrapProps }
