import type { ComponentProps } from "svelte"

import type SelectButton from "./select-button.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Select } from "./select.svelte"

export { default as SelectButton } from "./select-button.svelte"

export { default as SelectTrigger } from "./select-trigger.svelte"

export { default as SelectValue } from "./select-value.svelte"

export { default as SelectPopup } from "./select-popup.svelte"

export { default as SelectItem } from "./select-item.svelte"

export { default as SelectGroup } from "./select-group.svelte"

export { default as SelectLabel } from "./select-label.svelte"

export { default as SelectGroupLabel } from "./select-group-label.svelte"

export { default as SelectSeparator } from "./select-separator.svelte"

export { createListCollection } from "@ark-ui/svelte/collection"

export { default as SelectContent } from "./select-popup.svelte"

export { Select as SelectPrimitive } from "@ark-ui/svelte/select"

type SelectButtonProps = ComponentProps<typeof SelectButton>

export type { SelectButtonProps }
