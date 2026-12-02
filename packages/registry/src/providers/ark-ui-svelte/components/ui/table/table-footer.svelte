<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["tfoot"] & {
    ref?: HTMLElementTagNameMap["tfoot"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<tfoot data-slot="table-footer" {...props} bind:this={ref}>
  {@render children?.()}
</tfoot>
