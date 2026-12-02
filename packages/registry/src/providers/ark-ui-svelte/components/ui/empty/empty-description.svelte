<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["p"] & {
    ref?: HTMLElementTagNameMap["p"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<p data-slot="empty-description" {...props} bind:this={ref}>
  {@render children?.()}
</p>
