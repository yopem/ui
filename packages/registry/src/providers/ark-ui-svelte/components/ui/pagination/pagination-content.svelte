<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["ul"] & {
    ref?: HTMLElementTagNameMap["ul"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<ul data-slot="pagination-content" {...props} bind:this={ref}>
  {@render children?.()}
</ul>
