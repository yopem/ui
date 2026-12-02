<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Pagination } from "@ark-ui/svelte/pagination"

  type Props = ComponentProps<typeof Pagination.Root>

  let {
    ref = $bindable(null),
    page = $bindable(),
    pageSize = $bindable(),
    ...props
  }: Props = $props()
</script>

<Pagination.Root
  data-slot="pagination"
  {...props}
  bind:ref
  bind:page
  bind:pageSize
/>
