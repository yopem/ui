<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["a"] & {
    ref?: HTMLElementTagNameMap["a"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<a data-slot="breadcrumb-link" {...props} bind:this={ref}>
  {@render children?.()}
</a>
