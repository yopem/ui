<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["em"] & {
    ref?: HTMLElementTagNameMap["em"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<em data-slot="em" {...props} bind:this={ref}>
  {@render children?.()}
</em>
