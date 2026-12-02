<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Pagination } from "@ark-ui/svelte/pagination"

  type Props = ComponentProps<typeof Pagination.NextTrigger>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<Pagination.NextTrigger
  data-slot="pagination-next"
  {...props}
  bind:ref
  aria-label={props["aria-label"] ??
    (children || asChild ? undefined : "Next page")}
  {asChild}
>
  {#if !asChild}
    {#if children}{@render children()}{:else}›{/if}
  {/if}
</Pagination.NextTrigger>
