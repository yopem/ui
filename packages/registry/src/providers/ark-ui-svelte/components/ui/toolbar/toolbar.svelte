<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"
  import { manageToolbar, moveToolbarFocus } from "@registry/providers/ark-ui-svelte/lib/toolbar"

  type Props = SvelteHTMLElements["div"] & {
    ref?: HTMLElementTagNameMap["div"] | null
  } & { orientation?: "horizontal" | "vertical" }

  let {
    children,
    ref = $bindable(null),
    orientation = "horizontal",
    onkeydown,
    ...props
  }: Props = $props()

  const handleKeydown: NonNullable<Props["onkeydown"]> = (event) => {
    onkeydown?.(event)

    if (!event.defaultPrevented) moveToolbarFocus(event, orientation)
  }
</script>

<div
  data-slot="toolbar"
  {...props}
  bind:this={ref}
  {@attach manageToolbar}
  role="toolbar"
  aria-orientation={orientation}
  onkeydown={handleKeydown}
>
  {@render children?.()}
</div>
