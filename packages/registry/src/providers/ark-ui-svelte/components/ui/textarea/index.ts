import type { ComponentProps } from "svelte"

import type Textarea from "./textarea.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Textarea } from "./textarea.svelte"

export { Field as FieldPrimitive } from "@ark-ui/svelte/field"

type TextareaProps = ComponentProps<typeof Textarea>

export type { TextareaProps }
