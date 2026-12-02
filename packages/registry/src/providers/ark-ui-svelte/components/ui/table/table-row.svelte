<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["tr"] & {
    ref?: HTMLElementTagNameMap["tr"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<tr data-slot="table-row" {...props} bind:this={ref}>
  {@render children?.()}
</tr>
