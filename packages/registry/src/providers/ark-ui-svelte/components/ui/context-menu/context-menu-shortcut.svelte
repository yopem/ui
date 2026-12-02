<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["kbd"] & {
    ref?: HTMLElementTagNameMap["kbd"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<kbd data-slot="context-menu-shortcut" {...props} bind:this={ref}>
  {@render children?.()}
</kbd>
