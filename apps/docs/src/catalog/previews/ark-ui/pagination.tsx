import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationPrimitive,
} from "@registry/providers/ark-ui/components/ui/pagination"

export function Preview() {
  return (
    <Pagination count={100} pageSize={10} defaultPage={2}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious />
        </PaginationItem>
        <PaginationPrimitive.Context>
          {({ pages }) =>
            pages.map((page, index) => (
              <PaginationItem
                key={page.type === "page" ? page.value : `ellipsis-${index}`}
              >
                {page.type === "page" ? (
                  <PaginationLink {...page}>{page.value}</PaginationLink>
                ) : (
                  <PaginationEllipsis index={index} />
                )}
              </PaginationItem>
            ))
          }
        </PaginationPrimitive.Context>
        <PaginationItem>
          <PaginationNext />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
