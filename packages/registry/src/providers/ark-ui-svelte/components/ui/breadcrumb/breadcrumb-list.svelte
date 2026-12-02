<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["ol"] & {
    ref?: HTMLElementTagNameMap["ol"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<ol data-slot="breadcrumb-list" {...props} bind:this={ref}>
  {@render children?.()}
</ol>
