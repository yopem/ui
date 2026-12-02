<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["hr"] & {
    ref?: HTMLElementTagNameMap["hr"] | null
  }

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<hr data-slot="autocomplete-separator" {...props} bind:this={ref} />
