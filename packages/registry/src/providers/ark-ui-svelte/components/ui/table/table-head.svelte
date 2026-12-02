<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["th"] & {
    ref?: HTMLElementTagNameMap["th"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<th data-slot="table-head" {...props} bind:this={ref}>
  {@render children?.()}
</th>
