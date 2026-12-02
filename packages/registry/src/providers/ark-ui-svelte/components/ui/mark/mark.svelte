<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["mark"] & {
    ref?: HTMLElementTagNameMap["mark"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<mark data-slot="mark" {...props} bind:this={ref}>
  {@render children?.()}
</mark>
