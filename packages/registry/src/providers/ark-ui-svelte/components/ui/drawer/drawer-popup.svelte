<script lang="ts">
  import { getContext, type ComponentProps } from "svelte"
  import { Portal } from "@ark-ui/svelte/portal"
  import { Drawer } from "@ark-ui/svelte/drawer"

  type Props = ComponentProps<typeof Drawer.Content> & {
    frameTitle?: string
    showCloseButton?: boolean
    showBackdrop?: boolean
    portalled?: boolean
    closeProps?: ComponentProps<typeof Drawer.CloseTrigger>
    portalProps?: Omit<ComponentProps<typeof Portal>, "children">
  }

  let {
    ref = $bindable(null),
    children,
    asChild,
    frameTitle,
    showBackdrop = true,
    portalled = true,
    closeProps,
    portalProps,
    showCloseButton = false,
    ...props
  }: Props = $props()

  const positioned = getContext<boolean>("yopem-drawer-viewport")
</script>

{#snippet content()}
  <Drawer.Content data-slot="drawer-popup" {...props} bind:ref {asChild}>
    {#if !asChild}
      {#if frameTitle}<div data-slot="overlay-frame-title">
          {frameTitle}
        </div>{/if}
      <div data-slot="overlay-surface">{@render children?.()}</div>
      {#if showCloseButton}<Drawer.CloseTrigger
          data-slot="overlay-close"
          aria-label="Close"
          {...closeProps}
        >
          ×
        </Drawer.CloseTrigger>{/if}
    {/if}
  </Drawer.Content>
{/snippet}

{#if positioned}
  {@render content()}
{:else}
  <Portal disabled={!portalled} {...portalProps}>
    {#if showBackdrop}<Drawer.Backdrop data-slot="drawer-backdrop" />{/if}
    <Drawer.Positioner data-slot="drawer-viewport">
      {@render content()}
    </Drawer.Positioner>
  </Portal>
{/if}
