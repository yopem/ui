"use client"

import { Button } from "@registry/providers/ark-ui/components/ui/button"
import {
  ToastProvider,
  toastManager,
} from "@registry/providers/ark-ui/components/ui/toast"

export function Preview() {
  return (
    <ToastProvider>
      <Button
        onClick={() =>
          toastManager.create({
            title: "Recording saved",
            type: "success",
          })
        }
      >
        Show notification
      </Button>
    </ToastProvider>
  )
}
