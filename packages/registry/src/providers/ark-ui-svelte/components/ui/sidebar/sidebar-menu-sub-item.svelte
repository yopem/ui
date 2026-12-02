<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["li"] & {
    ref?: HTMLElementTagNameMap["li"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<li data-slot="sidebar-menu-sub-item" {...props} bind:this={ref}>
  {@render children?.()}
</li>
