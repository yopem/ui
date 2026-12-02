<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["blockquote"] & {
    ref?: HTMLElementTagNameMap["blockquote"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<blockquote data-slot="blockquote" {...props} bind:this={ref}>
  {@render children?.()}
</blockquote>
