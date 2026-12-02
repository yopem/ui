<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Pagination } from "@ark-ui/svelte/pagination"

  type Props = ComponentProps<typeof Pagination.Ellipsis>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<Pagination.Ellipsis
  data-slot="pagination-ellipsis"
  {...props}
  bind:ref
  {asChild}
>
  {#if !asChild}
    {#if children}{@render children()}{:else}…{/if}
  {/if}
</Pagination.Ellipsis>
