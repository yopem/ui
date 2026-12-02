<script lang="ts">
  import type { FloatPlacement } from "./types"
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["div"] & {
    placement?: FloatPlacement
    ref?: HTMLElementTagNameMap["div"] | null
  }

  let { children, placement = "top-end", ref = $bindable(null), ...props }: Props = $props()
</script>

<div data-slot="float" data-placement={placement} {...props} bind:this={ref}>
  {@render children?.()}
</div>
