<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["div"] & {
    ref?: HTMLElementTagNameMap["div"] | null
  } & { fluid?: boolean }

  let {
    children,
    ref = $bindable(null),
    fluid = false,
    ...props
  }: Props = $props()
</script>

<div data-slot="container" {...props} bind:this={ref} data-fluid={fluid}>
  {@render children?.()}
</div>
