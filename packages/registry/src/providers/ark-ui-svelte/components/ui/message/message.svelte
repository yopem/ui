<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["div"] & {
    ref?: HTMLElementTagNameMap["div"] | null
  } & { align?: "start" | "end" }

  let {
    children,
    ref = $bindable(null),
    align = "start",
    ...props
  }: Props = $props()
</script>

<div data-slot="message" {...props} bind:this={ref} data-align={align}>
  {@render children?.()}
</div>
