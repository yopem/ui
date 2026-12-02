<script lang="ts">
  import type { TableVariant } from "./types"
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["table"] & {
    ref?: HTMLElementTagNameMap["table"] | null
  } & { rowBorders?: boolean; variant?: TableVariant }

  let {
    children,
    ref = $bindable(null),
    rowBorders = false,
    variant = "default",
    ...props
  }: Props = $props()
</script>

<div data-slot="table-container" data-variant={variant}>
  <table
    data-slot="table"
    {...props}
    bind:this={ref}
    data-row-borders={rowBorders}
  >
    {@render children?.()}
  </table>
</div>
