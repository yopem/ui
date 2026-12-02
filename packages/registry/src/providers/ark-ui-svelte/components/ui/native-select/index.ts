import type { ComponentProps } from "svelte"

import type NativeSelect from "./native-select.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as NativeSelect } from "./native-select.svelte"

type NativeSelectProps = ComponentProps<typeof NativeSelect>

export type { NativeSelectProps }
