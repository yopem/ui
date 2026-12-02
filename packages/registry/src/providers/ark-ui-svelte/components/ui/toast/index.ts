import type { ComponentProps } from "svelte"

import type ToastProvider from "./toast-provider.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as ToastProvider } from "./toast-provider.svelte"

export { default as ToastIcon } from "./toast-icon.svelte"

export {
  createToaster,
  Toast as ToastPrimitive,
  type ToastPlacement as ToastPosition,
} from "@ark-ui/svelte/toast"

export { toastManager } from "@registry/providers/ark-ui-svelte/lib/toast"

type ToastProviderProps = ComponentProps<typeof ToastProvider>

export type { ToastProviderProps }
