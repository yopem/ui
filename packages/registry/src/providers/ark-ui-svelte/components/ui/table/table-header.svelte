<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["thead"] & {
    ref?: HTMLElementTagNameMap["thead"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<thead data-slot="table-header" {...props} bind:this={ref}>
  {@render children?.()}
</thead>
