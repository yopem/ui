<script lang="ts">
  import { Toast, Toaster } from "@ark-ui/svelte/toast"
  import { Portal } from "@ark-ui/svelte/portal"
  import type { ComponentProps, Snippet } from "svelte"
  import { toastManager } from "@registry/providers/ark-ui-svelte/lib/toast"
  import ToastIcon from "./toast-icon.svelte"

  type Props = Omit<ComponentProps<typeof Toaster>, "children" | "toaster"> & {
    children?: Snippet
    toaster?: ComponentProps<typeof Toaster>["toaster"]
    portalProps?: Omit<ComponentProps<typeof Portal>, "children">
  }

  let {
    children,
    toaster = toastManager,
    portalProps,
    ref = $bindable(null),
    ...props
  }: Props = $props()
</script>

{@render children?.()}
<Portal {...portalProps}>
  <Toaster data-slot="toast-viewport" {...props} {toaster} bind:ref>
    {#snippet children(toast)}
      <Toast.Root data-slot="toast" data-type={toast().type}>
        <ToastIcon type={toast().type} />
        <div>
          {#if toast().title}<Toast.Title data-slot="toast-title">
              {toast().title}
            </Toast.Title>{/if}
          {#if toast().description}<Toast.Description
              data-slot="toast-description"
            >
              {toast().description}
            </Toast.Description>{/if}
          {#if toast().action}<Toast.ActionTrigger data-slot="toast-action">
              {toast().action?.label}
            </Toast.ActionTrigger>{/if}
        </div>
        <Toast.CloseTrigger
          data-slot="toast-close"
          aria-label="Dismiss notification"
        >
          ×
        </Toast.CloseTrigger>
      </Toast.Root>
    {/snippet}
  </Toaster>
</Portal>
