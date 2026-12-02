import type { ComponentProps } from "svelte"

import type PaginationLink from "./pagination-link.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as Pagination } from "./pagination.svelte"

export { default as PaginationLink } from "./pagination-link.svelte"

export { default as PaginationPrevious } from "./pagination-previous.svelte"

export { default as PaginationNext } from "./pagination-next.svelte"

export { default as PaginationEllipsis } from "./pagination-ellipsis.svelte"

export { default as PaginationContent } from "./pagination-content.svelte"

export { default as PaginationItem } from "./pagination-item.svelte"

export { Pagination as PaginationPrimitive } from "@ark-ui/svelte/pagination"

type PaginationLinkProps = ComponentProps<typeof PaginationLink>

export type { PaginationLinkProps }
