import type { ComponentProps } from "svelte"

import type Button from "./button.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Button } from "./button.svelte"

type ButtonProps = ComponentProps<typeof Button>

export type { ButtonProps }
