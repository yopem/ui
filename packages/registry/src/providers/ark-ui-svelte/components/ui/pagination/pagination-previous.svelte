<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Pagination } from "@ark-ui/svelte/pagination"

  type Props = ComponentProps<typeof Pagination.PrevTrigger>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<Pagination.PrevTrigger
  data-slot="pagination-previous"
  {...props}
  bind:ref
  aria-label={props["aria-label"] ??
    (children || asChild ? undefined : "Previous page")}
  {asChild}
>
  {#if !asChild}
    {#if children}{@render children()}{:else}‹{/if}
  {/if}
</Pagination.PrevTrigger>
