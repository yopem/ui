import type { ComponentProps } from "svelte"

import type ListItem from "./list-item.svelte"
import type List from "./list.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as List } from "./list.svelte"

export { default as ListItem } from "./list-item.svelte"

type ListProps = ComponentProps<typeof List>

type ListItemProps = ComponentProps<typeof ListItem>

export type { ListProps, ListItemProps }
