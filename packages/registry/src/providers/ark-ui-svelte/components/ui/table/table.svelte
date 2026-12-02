<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["table"] & {
    ref?: HTMLElementTagNameMap["table"] | null
  } & { rowBorders?: boolean }

  let {
    children,
    ref = $bindable(null),
    rowBorders = false,
    ...props
  }: Props = $props()
</script>

<table
  data-slot="table"
  {...props}
  bind:this={ref}
  data-row-borders={rowBorders}
>
  {@render children?.()}
</table>
