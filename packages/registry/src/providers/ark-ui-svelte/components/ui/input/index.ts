import type { ComponentProps } from "svelte"

import { Field } from "@ark-ui/svelte/field"

import type Input from "./input.svelte"
import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Input } from "./input.svelte"

const InputPrimitive = Field.Input

export { InputPrimitive }

type InputProps = ComponentProps<typeof Input>

export type { InputProps }
