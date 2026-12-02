<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["pre"] & {
    ref?: HTMLElementTagNameMap["pre"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<pre data-slot="pre" {...props} bind:this={ref}>
  {@render children?.()}
</pre>
