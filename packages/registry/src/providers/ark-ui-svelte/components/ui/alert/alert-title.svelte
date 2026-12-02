<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["h5"] & {
    ref?: HTMLElementTagNameMap["h5"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<h5 data-slot="alert-title" {...props} bind:this={ref}>
  {@render children?.()}
</h5>
