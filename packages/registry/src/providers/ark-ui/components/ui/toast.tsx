"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps, ReactNode } from "react"

import { Portal, type PortalProps } from "@ark-ui/react/portal"
import {
  Toast,
  Toaster,
  createToaster,
  type CreateToasterReturn,
} from "@ark-ui/react/toast"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { buttonVariants } from "@registry/providers/ark-ui/components/ui/button"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  LoaderCircleIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react"

const spin = stylex.keyframes({ to: { transform: "rotate(360deg)" } })

const styles = stylex.create({
  viewport: {
    display: "flex",
    inlineSize: "calc(100% - var(--toast-inset) * 2)",
    marginInline: "auto",
    maxInlineSize: "22.5rem",
    zIndex: 60,
    "--toast-inset": { default: "1rem", "@media (min-width: 640px)": "2rem" },
  },
  root: {
    backgroundClip: "padding-box",
    backgroundColor: tokens["--popover"],
    borderColor: tokens["--border"],
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: tokens["--shadow-md"],
    color: tokens["--popover-foreground"],
    inlineSize: "100%",
    opacity: "var(--opacity, 1)",
    transform: "translate3d(var(--x, 0), var(--y, 0), 0)",
    transitionProperty: "transform, opacity, scale",
    transitionDuration: {
      default: "250ms",
      "@media (prefers-reduced-motion: reduce)": "0ms",
    },
    zIndex: "var(--z-index)",
    "[data-side=top]": { transformOrigin: "center top" },
    "[data-side=bottom]": { transformOrigin: "center bottom" },
    "[data-overlap][data-sibling]": {
      blockSize: "var(--height)",
      scale: "max(0, calc(1 - var(--index) * 0.05))",
    },
  },
  content: {
    alignItems: "center",
    display: "flex",
    fontSize: "0.875rem",
    gap: "0.375rem",
    justifyContent: "space-between",
    overflow: "hidden",
    paddingBlock: "0.75rem",
    paddingInline: "0.875rem",
    transitionDuration: "250ms",
    transitionProperty: "opacity",
  },
  message: { display: "flex", gap: "0.5rem" },
  text: { display: "flex", flexDirection: "column", gap: "0.125rem" },
  title: { fontWeight: 500 },
  description: { color: tokens["--muted-foreground"] },
  icon: { display: "block" },
  iconSvg: {
    blockSize: "1lh",
    inlineSize: "1rem",
    flexShrink: 0,
    pointerEvents: "none",
    '[data-toast-type="error"]': { color: tokens["--destructive-foreground"] },
    '[data-toast-type="info"]': { color: tokens["--info"] },
    '[data-toast-type="success"]': { color: tokens["--success"] },
    '[data-toast-type="warning"]': { color: tokens["--warning"] },
  },
  loadingIcon: {
    animationDuration: "1s",
    animationIterationCount: "infinite",
    animationName: spin,
    animationTimingFunction: "linear",
    opacity: 0.8,
  },
})

const TOAST_ICONS = {
  error: CircleAlertIcon,
  info: InfoIcon,
  loading: LoaderCircleIcon,
  success: CircleCheckIcon,
  warning: TriangleAlertIcon,
} as const

export const toastManager = createToaster({
  gap: 12,
  offsets: "var(--toast-inset)",
  overlap: true,
  placement: "bottom-end",
  removeDelay: 250,
})

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right"

export type ToastProviderProps = StyleXComponentProps<
  Omit<ComponentProps<typeof Toaster>, "children" | "toaster">,
  {
    children?: ReactNode
    toaster?: CreateToasterReturn
    portalProps?: PortalProps
  }
>

function isToastType(type: string): type is keyof typeof TOAST_ICONS {
  return Object.hasOwn(TOAST_ICONS, type)
}

/** @internal */
export function ToastIcon({ type }: { type?: string }) {
  const Icon = type && isToastType(type) ? TOAST_ICONS[type] : null

  if (!Icon) return null

  return (
    <div {...stylex.props(styles.icon)} data-slot="toast-icon">
      <Icon
        {...stylex.props(
          styles.iconSvg,
          type === "loading" && styles.loadingIcon,
        )}
        data-toast-type={type}
        aria-hidden
      />
    </div>
  )
}

export function ToastProvider({
  children,
  toaster = toastManager,
  portalProps,
  xstyle,
  className,
  ...props
}: ToastProviderProps) {
  return (
    <>
      {children}
      <Portal {...portalProps}>
        <Toaster
          toaster={toaster}
          data-slot="toast-viewport"
          {...mergeStylexProps(
            stylexProps(className, styles.viewport, xstyle),
            props,
          )}
        >
          {(toast) => (
            <Toast.Root data-slot="toast-root" {...stylex.props(styles.root)}>
              <div {...stylex.props(styles.content)} data-slot="toast-content">
                <div {...stylex.props(styles.message)}>
                  <ToastIcon type={toast.type} />
                  <div {...stylex.props(styles.text)}>
                    {toast.title != null && (
                      <Toast.Title
                        data-slot="toast-title"
                        {...stylex.props(styles.title)}
                      >
                        {toast.title}
                      </Toast.Title>
                    )}
                    {toast.description != null && (
                      <Toast.Description
                        data-slot="toast-description"
                        {...stylex.props(styles.description)}
                      >
                        {toast.description}
                      </Toast.Description>
                    )}
                  </div>
                </div>
                {toast.action && (
                  <Toast.ActionTrigger
                    className={buttonVariants({ size: "xs" })}
                    data-slot="toast-action"
                  >
                    {toast.action.label}
                  </Toast.ActionTrigger>
                )}
                <Toast.CloseTrigger
                  aria-label="Dismiss notification"
                  className={buttonVariants({
                    variant: "ghost",
                    size: "icon-xs",
                  })}
                  data-slot="toast-close"
                >
                  <XIcon size={16} aria-hidden />
                </Toast.CloseTrigger>
              </div>
            </Toast.Root>
          )}
        </Toaster>
      </Portal>
    </>
  )
}

export { Toast as ToastPrimitive }
