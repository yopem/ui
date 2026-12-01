"use client"

import type { MouseEvent } from "react"

import { createToaster } from "@ark-ui/react/toast"
import { Wrap } from "@registry/components/ui/wrap"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import {
  toastManager,
  ToastProvider,
} from "@registry/providers/ark-ui/components/ui/toast"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  anchor: { anchorName: "--toast-preview-anchor" },
  anchoredViewport: {
    blockSize: "var(--first-height)",
    inlineSize: "min(14rem, calc(100vi - 1rem))",
    positionAnchor: "--toast-preview-anchor",
    "--toast-anchor-top": `calc(anchor(bottom) + ${tokens["--spacing"]})`,
  },
  above: {
    "--toast-anchor-top": `calc(anchor(top) - var(--first-height) - ${tokens["--spacing"]})`,
  },
})

const anchoredToaster = createToaster({
  offsets: {
    bottom: "0px",
    left: "clamp(0.5rem, anchor(left), max(0.5rem, 100vi - 14.5rem))",
    right: "clamp(0.5rem, anchor(right), max(0.5rem, 100vi - 14.5rem))",
    top: "var(--toast-anchor-top)",
  },
  max: 1,
  placement: "top-start",
})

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
  const [above, setAbove] = useState(false)

  const [showAnchoredToast] = useState(
    () =>
      function createAnchoredToast(event: MouseEvent<HTMLButtonElement>) {
        const toaster = CSS.supports("anchor-name", "--toast-preview-anchor")
          ? anchoredToaster
          : toastManager

        const { top, height } = event.currentTarget.getBoundingClientRect()

        setAbove(top + height / 2 > window.innerHeight / 2)
        toaster.create({ title: "Field visit reserved" })
      },
  )

  return (
    <ToastProvider>
      <ToastProvider
        toaster={anchoredToaster}
        xstyle={[styles.anchoredViewport, above && styles.above]}
      />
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
        <Button
          onClick={showAnchoredToast}
          variant="outline"
          xstyle={styles.anchor}
        >
          Anchored Toast
        </Button>
      </Wrap>
    </ToastProvider>
  )
}
