<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["div"] & {
    ref?: HTMLElementTagNameMap["div"] | null
  } & { orientation?: "horizontal" | "vertical" }

  let {
    children,
    ref = $bindable(null),
    orientation = "horizontal",
    ...props
  }: Props = $props()
</script>

<div
  data-slot="drawer-menu-group"
  {...props}
  bind:this={ref}
  role={props.role ?? "group"}
  data-orientation={orientation}
>
  {@render children?.()}
</div>
