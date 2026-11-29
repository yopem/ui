"use client"

import type { MouseEvent } from "react"

import { Wrap } from "@registry/components/ui/wrap"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import {
  toastManager,
  ToastProvider,
} from "@registry/providers/ark-ui/components/ui/toast"

function showDefaultToast() {
  toastManager.create({
    description: "East gate · Saturday at 07:00",
    title: "Field visit reserved",
  })
}

function showStatusToast(event: MouseEvent<HTMLButtonElement>) {
  const type = event.currentTarget.value

  toastManager.create({
    duration: Infinity,
    title: `${type[0].toUpperCase()}${type.slice(1)} notification`,
    type,
  })
}

export function Preview() {
  return (
    <ToastProvider>
      <Wrap>
        <Button onClick={showDefaultToast} variant="outline">
          Default Toast
        </Button>
        {(["success", "error", "info", "warning"] as const).map((type) => (
          <Button
            key={type}
            onClick={showStatusToast}
            value={type}
            variant="outline"
          >
            {type[0].toUpperCase() + type.slice(1)} Toast
          </Button>
        ))}
      </Wrap>
    </ToastProvider>
  )
}
