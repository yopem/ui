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

const styles = stylex.create({
  anchor: { anchorName: "--toast-preview-anchor" },
  anchoredViewport: {
    blockSize: "var(--first-height)",
    inlineSize: "14rem",
    positionAnchor: "--toast-preview-anchor",
    positionTryFallbacks: "flip-inline, flip-block, flip-inline flip-block",
  },
})

const anchoredToaster = createToaster({
  offsets: {
    bottom: "0px",
    left: "anchor(left)",
    right: "0px",
    top: `calc(anchor(bottom) + ${tokens["--spacing"]})`,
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

function showAnchoredToast() {
  const toaster = CSS.supports("anchor-name", "--toast-preview-anchor")
    ? anchoredToaster
    : toastManager

  toaster.create({ title: "Field visit reserved" })
}

export function Preview() {
  return (
    <ToastProvider>
      <ToastProvider
        toaster={anchoredToaster}
        xstyle={styles.anchoredViewport}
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
