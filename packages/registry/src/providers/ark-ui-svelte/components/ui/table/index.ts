import type { ComponentProps } from "svelte"

import type Table from "./table.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Table } from "./table.svelte"

export { default as TableHeader } from "./table-header.svelte"

export { default as TableBody } from "./table-body.svelte"

export { default as TableFooter } from "./table-footer.svelte"

export { default as TableRow } from "./table-row.svelte"

export { default as TableHead } from "./table-head.svelte"

export { default as TableCell } from "./table-cell.svelte"

export { default as TableCaption } from "./table-caption.svelte"

type TableProps = ComponentProps<typeof Table>

export type { TableProps }

export type { TableVariant } from "./types"
