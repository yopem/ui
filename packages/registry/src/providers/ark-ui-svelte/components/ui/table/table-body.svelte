<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["tbody"] & {
    ref?: HTMLElementTagNameMap["tbody"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<tbody data-slot="table-body" {...props} bind:this={ref}>
  {@render children?.()}
</tbody>
