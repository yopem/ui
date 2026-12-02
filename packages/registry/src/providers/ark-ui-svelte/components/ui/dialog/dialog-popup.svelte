<script lang="ts">
  import { getContext, type ComponentProps } from "svelte"
  import { Portal } from "@ark-ui/svelte/portal"
  import { Dialog } from "@ark-ui/svelte/dialog"

  type Props = ComponentProps<typeof Dialog.Content> & {
    frameTitle?: string
    variant?: "default" | "bottom-mobile"
    showCloseButton?: boolean
    showBackdrop?: boolean
    portalled?: boolean
    closeProps?: ComponentProps<typeof Dialog.CloseTrigger>
    portalProps?: Omit<ComponentProps<typeof Portal>, "children">
  }

  let {
    ref = $bindable(null),
    children,
    asChild,
    frameTitle,
    variant = "default",
    showBackdrop = true,
    portalled = true,
    closeProps,
    portalProps,
    showCloseButton = true,
    ...props
  }: Props = $props()

  const positioned = getContext<boolean>("yopem-dialog-viewport")
</script>

{#snippet content()}
  <Dialog.Content
    data-slot="dialog-popup"
    data-variant={variant}
    {...props}
    bind:ref
    {asChild}
  >
    {#if !asChild}
      {#if frameTitle}<div data-slot="overlay-frame-title">
          {frameTitle}
        </div>{/if}
      <div data-slot="overlay-surface">{@render children?.()}</div>
      {#if showCloseButton}<Dialog.CloseTrigger
          data-slot="overlay-close"
          aria-label="Close"
          {...closeProps}
        >
          ×
        </Dialog.CloseTrigger>{/if}
    {/if}
  </Dialog.Content>
{/snippet}

{#if positioned}
  {@render content()}
{:else}
  <Portal disabled={!portalled} {...portalProps}>
    {#if showBackdrop}<Dialog.Backdrop data-slot="dialog-backdrop" />{/if}
    <Dialog.Positioner data-slot="dialog-viewport">
      {@render content()}
    </Dialog.Positioner>
  </Portal>
{/if}
