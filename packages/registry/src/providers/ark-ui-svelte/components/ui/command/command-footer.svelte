<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["footer"] & {
    ref?: HTMLElementTagNameMap["footer"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<footer data-slot="command-footer" {...props} bind:this={ref}>
  {@render children?.()}
</footer>
