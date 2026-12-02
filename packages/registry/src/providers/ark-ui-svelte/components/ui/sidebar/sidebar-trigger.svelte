<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"
  import { useSidebar as getSidebar } from "@registry/providers/ark-ui-svelte/lib/sidebar"

  type Props = SvelteHTMLElements["button"] & {
    ref?: HTMLElementTagNameMap["button"] | null
  }

  let {
    children,
    ref = $bindable(null),
    onclick: onClick,
    ...props
  }: Props = $props()

  const sidebar = getSidebar()

  const onclick: NonNullable<Props["onclick"]> = (event) => {
    onClick?.(event)

    if (!event.defaultPrevented) sidebar.toggle()
  }
</script>

<button
  data-slot="sidebar-trigger"
  {...props}
  bind:this={ref}
  type="button"
  aria-label={props["aria-label"] ?? "Toggle sidebar"}
  aria-expanded={sidebar.visible()}
  aria-controls={sidebar.id}
  {onclick}
>
  {#if children}{@render children()}{:else}☰{/if}
</button>
