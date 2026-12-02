<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Pagination } from "@ark-ui/svelte/pagination"

  type Props = ComponentProps<typeof Pagination.Item>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<Pagination.Item data-slot="pagination-link" {...props} bind:ref {asChild}>
  {#if !asChild}
    {#if children}{@render children()}{:else}{props.value}{/if}
  {/if}
</Pagination.Item>
