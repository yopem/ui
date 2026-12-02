<script lang="ts">
  import { Pagination, PaginationLink, PaginationPrevious, PaginationNext } from "@registry/providers/ark-ui-svelte/components/ui/pagination"
</script>

<Pagination count={30} pageSize={10}>
<PaginationPrevious>Previous</PaginationPrevious>
<PaginationLink type="page" value={1}>1</PaginationLink>
<PaginationNext>Next</PaginationNext>
</Pagination>
