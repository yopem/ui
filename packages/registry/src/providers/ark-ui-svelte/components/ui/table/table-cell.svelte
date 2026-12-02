<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["td"] & {
    ref?: HTMLElementTagNameMap["td"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<td data-slot="table-cell" {...props} bind:this={ref}>
  {@render children?.()}
</td>
