import type { ComponentProps } from "svelte"

import type Prose from "./prose.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Prose } from "./prose.svelte"

type ProseProps = ComponentProps<typeof Prose>

export type { ProseProps }
