<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["label"] & {
    ref?: HTMLElementTagNameMap["label"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<label data-slot="label" {...props} bind:this={ref}>
  {@render children?.()}
</label>
