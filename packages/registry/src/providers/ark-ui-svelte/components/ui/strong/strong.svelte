<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["strong"] & {
    ref?: HTMLElementTagNameMap["strong"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<strong data-slot="strong" {...props} bind:this={ref}>
  {@render children?.()}
</strong>
