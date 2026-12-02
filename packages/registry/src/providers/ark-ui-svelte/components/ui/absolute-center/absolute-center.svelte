<script lang="ts">
  import type { AbsoluteCenterAxis } from "./types"
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["div"] & {
    axis?: AbsoluteCenterAxis
    ref?: HTMLElementTagNameMap["div"] | null
  }

  let { children, axis = "both", ref = $bindable(null), ...props }: Props = $props()
</script>

<div data-slot="absolute-center" data-axis={axis} {...props} bind:this={ref}>
  {@render children?.()}
</div>
