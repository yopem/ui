<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["header"] & {
    ref?: HTMLElementTagNameMap["header"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<header data-slot="sidebar-header" {...props} bind:this={ref}>
  {@render children?.()}
</header>
