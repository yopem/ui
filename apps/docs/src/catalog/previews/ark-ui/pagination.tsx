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
    <Pagination count={100} pageSize={10} defaultPage={2} siblingCount={0}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious />
        </PaginationItem>
        <PaginationPrimitive.Context>
          {({ page: currentPage, pages }) =>
            (currentPage <= 3 ? pages.slice(0, -1) : pages).map(
              (page, index) => (
                <PaginationItem
                  key={
                    page.type === "page"
                      ? page.value
                      : index <= 1
                        ? "leading-ellipsis"
                        : "trailing-ellipsis"
                  }
                >
                  {page.type === "page" ? (
                    <PaginationLink {...page}>{page.value}</PaginationLink>
                  ) : (
                    <PaginationEllipsis index={index} />
                  )}
                </PaginationItem>
              ),
            )
          }
        </PaginationPrimitive.Context>
        <PaginationItem>
          <PaginationNext />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
