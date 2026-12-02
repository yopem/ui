<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["form"] & {
    ref?: HTMLElementTagNameMap["form"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<form data-slot="form" {...props} bind:this={ref}>
  {@render children?.()}
</form>
