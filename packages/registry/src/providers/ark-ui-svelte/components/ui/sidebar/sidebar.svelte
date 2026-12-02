<script lang="ts">
  import { Dialog } from "@ark-ui/svelte/dialog"
  import { Portal } from "@ark-ui/svelte/portal"
  import type { SvelteHTMLElements } from "svelte/elements"
  import { useSidebar as getSidebar } from "@registry/providers/ark-ui-svelte/lib/sidebar"
  import SidebarMobileContent from "./sidebar-mobile-content.svelte"

  type Props = SvelteHTMLElements["aside"] & {
    ref?: HTMLElement | null
    side?: "left" | "right"
    variant?: "sidebar" | "floating" | "inset"
    collapsible?: "offcanvas" | "icon" | "none"
  }

  let {
    children,
    ref = $bindable(null),
    side = "left",
    variant = "sidebar",
    collapsible = "offcanvas",
    ...props
  }: Props = $props()

  const sidebar = getSidebar()
</script>

{#if sidebar.mobile() && collapsible !== "none"}
  <Dialog.Root
    open={sidebar.mobileOpen()}
    onOpenChange={(details) => sidebar.setMobileOpen(details.open)}
  >
    <Portal>
      <Dialog.Backdrop data-slot="sidebar-backdrop" />
      <Dialog.Positioner data-slot="sidebar-positioner" data-side={side}>
        <SidebarMobileContent aria-label={props["aria-label"] ?? "Sidebar"}>
          <aside data-slot="sidebar" {...props} id={sidebar.id} bind:this={ref}>
            <Dialog.CloseTrigger
              data-slot="sidebar-close"
              aria-label="Close sidebar"
            >
              ×
            </Dialog.CloseTrigger>
            {@render children?.()}
          </aside>
        </SidebarMobileContent>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
{:else}
  <aside
    data-slot="sidebar"
    data-side={side}
    data-variant={variant}
    data-collapsible={collapsible}
    data-state={sidebar.open() ? "expanded" : "collapsed"}
    {...props}
    id={sidebar.id}
    bind:this={ref}
    hidden={collapsible === "offcanvas" && !sidebar.open()}
  >
    {@render children?.()}
  </aside>
{/if}
