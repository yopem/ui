import { createToaster } from "@ark-ui/svelte/toast"

export const toastManager = createToaster({
  gap: 12,
  offsets: "var(--toast-inset)",
  overlap: true,
  placement: "bottom-end",
  removeDelay: 250,
})
