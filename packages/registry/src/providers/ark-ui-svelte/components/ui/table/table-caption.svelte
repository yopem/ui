<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["caption"] & {
    ref?: HTMLElementTagNameMap["caption"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<caption data-slot="table-caption" {...props} bind:this={ref}>
  {@render children?.()}
</caption>
