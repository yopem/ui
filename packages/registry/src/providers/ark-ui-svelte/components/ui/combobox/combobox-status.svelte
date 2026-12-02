<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["div"] & {
    ref?: HTMLElementTagNameMap["div"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<div data-slot="combobox-status" {...props} bind:this={ref} role="status">
  {@render children?.()}
</div>
