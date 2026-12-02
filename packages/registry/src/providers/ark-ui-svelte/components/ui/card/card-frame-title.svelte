<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["h3"] & {
    ref?: HTMLElementTagNameMap["h3"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<h3 data-slot="card-frame-title" {...props} bind:this={ref}>
  {@render children?.()}
</h3>
