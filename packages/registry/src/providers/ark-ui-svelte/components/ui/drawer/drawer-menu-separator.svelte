<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["div"] & {
    ref?: HTMLElementTagNameMap["div"] | null
  } & { orientation?: "horizontal" | "vertical"; decorative?: boolean }

  let {
    children,
    ref = $bindable(null),
    orientation = "horizontal",
    decorative = false,
    ...props
  }: Props = $props()
</script>

<div
  data-slot="drawer-menu-separator"
  {...props}
  bind:this={ref}
  role={decorative ? "none" : "separator"}
  aria-orientation={decorative ? undefined : orientation}
  data-orientation={orientation}
>
  {@render children?.()}
</div>
