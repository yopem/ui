import type { ReactNode } from "react"

import { ToastProvider } from "@registry/providers/base-ui/components/ui/toast"
import { ThemeProvider } from "@registry/theme/theme-provider"

import { PackageManagerProvider } from "./package-manager"

export function DocsProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <PackageManagerProvider>{children}</PackageManagerProvider>
      </ToastProvider>
    </ThemeProvider>
  )
}
