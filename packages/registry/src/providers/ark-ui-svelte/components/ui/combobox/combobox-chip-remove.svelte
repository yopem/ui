<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["button"] & { ref?: HTMLButtonElement | null }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<button
  type="button"
  data-slot="combobox-chip-remove"
  aria-label="Remove"
  {...props}
  bind:this={ref}
>
  {#if children}{@render children()}{:else}×{/if}
</button>
