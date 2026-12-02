<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["input"] & {
    ref?: HTMLElementTagNameMap["input"] | null
  }

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<input data-slot="toolbar-input" {...props} bind:this={ref} />
