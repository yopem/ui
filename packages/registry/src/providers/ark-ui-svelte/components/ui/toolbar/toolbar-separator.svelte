<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["span"] & {
    ref?: HTMLElementTagNameMap["span"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<span data-slot="toolbar-separator" {...props} bind:this={ref} role="separator">
  {@render children?.()}
</span>
