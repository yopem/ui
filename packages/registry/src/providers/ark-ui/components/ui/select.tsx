"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ButtonHTMLAttributes } from "react"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import { Portal, type PortalProps } from "@ark-ui/react/portal"
import { Select as SelectPrimitive } from "@ark-ui/react/select"
import {
  isCallback,
  isString,
  mergeStylexProps,
  stylexProps,
} from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"
import { ChevronsUpDownIcon } from "lucide-react"

export const selectSlotStyles = stylex.create({
  icon: {
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    flexShrink: 0,
    pointerEvents: "none",
  },
})

const styles = stylex.create({
  root: { inlineSize: "100%", minInlineSize: 0 },
  trigger: {
    lineHeight: "1.25rem",
    alignItems: "center",
    backgroundClip: "padding-box",
    backgroundColor: tokens["--control-background"],
    borderColor: {
      default: tokens["--input"],
      ":focus-visible": tokens["--ring"],
      '[aria-invalid="true"]':
        "color-mix(in oklab, var(--destructive, currentColor) 36%, transparent)",
    },
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: tokens["--shadow-sm"],
      ":focus-visible": `0 0 0 3px color-mix(in oklab, var(--ring, currentColor) 24%, transparent)`,
      "[data-pressed]": "none",
    },
    color: tokens["--foreground"],
    display: "inline-flex",
    fontSize: "0.875rem",
    fontWeight: 450,
    gap: "0.5rem",
    inlineSize: "100%",
    justifyContent: "space-between",
    minBlockSize: {
      default: "2.5rem",
      "@media (min-width: 640px)": "2.5rem",
    },
    minInlineSize: "min(9rem, 100%)",
    outline: "none",
    paddingBlock: "0.5rem",
    paddingInline: "0.75rem",
    position: "relative",
    textAlign: "start",
    transitionProperty: "box-shadow",
    userSelect: "none",
    opacity: {
      default: null,
      "[data-disabled]": 0.64,
    },
    pointerEvents: {
      default: null,
      "[data-disabled]": "none",
    },
    "::after": {
      content: {
        default: null,
        "@media (pointer: coarse)": '""',
      },
      minBlockSize: {
        default: null,
        "@media (pointer: coarse)": "2.75rem",
      },
      position: {
        default: null,
        "@media (pointer: coarse)": "absolute",
      },
      inlineSize: {
        default: null,
        "@media (pointer: coarse)": "100%",
      },
    },
  },
  triggerLarge: {
    minBlockSize: "3rem",
  },
  triggerSmall: {
    gap: "0.375rem",
    minBlockSize: "2rem",
    paddingBlock: "0.25rem",
    paddingInline: "calc(0.625rem - 1px)",
  },
  button: { minInlineSize: 0 },
  buttonValue: {
    flex: 1,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  value: {
    flex: 1,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    "[data-placeholder]": { color: tokens["--muted-foreground"] },
  },
  triggerIcon: {
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    marginInlineEnd: "-0.25rem",
    opacity: 0.8,
  },
  positioner: { userSelect: "none", zIndex: 50 },
  popup: {
    color: tokens["--foreground"],
    outline: "none",
    transformOrigin: "var(--transform-origin)",
  },
  scrollArrow: {
    alignItems: "center",
    blockSize: "1.5rem",
    cursor: "default",
    display: "flex",
    inlineSize: "100%",
    justifyContent: "center",
    position: "relative",
    zIndex: 50,
  },
  scrollUp: { insetBlockStart: 0 },
  scrollDown: { insetBlockEnd: 0 },
  arrowIcon: {
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    position: "relative",
  },
  popupSurface: {
    backgroundClip: "padding-box",
    backgroundColor: tokens["--popover"],
    blockSize: "100%",
    borderRadius: tokens["--radius"],
    boxShadow: tokens["--shadow-md"],
    minInlineSize: "var(--reference-width)",
    position: "relative",
  },
  list: {
    maxBlockSize: "var(--available-height)",
    overflowY: "auto",
    padding: "0.25rem",
  },
  item: {
    alignItems: "center",
    borderRadius: tokens["--radius-sm"],
    cursor: "default",
    display: "grid",
    fontSize: "0.875rem",
    fontWeight: 450,
    gap: "0.5rem",
    gridTemplateColumns: "1rem 1fr",
    lineHeight: "1.25rem",
    minBlockSize: "2rem",
    outline: "none",
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
    backgroundColor: {
      default: null,
      "[data-highlighted]": tokens["--accent"],
      "[data-state=checked]": tokens["--accent-solid"],
      "[data-state=checked][data-highlighted]": tokens["--accent-solid"],
    },
    color: {
      default: null,
      "[data-highlighted]": tokens["--accent-foreground"],
      "[data-state=checked]": tokens["--accent-solid-foreground"],
      "[data-state=checked][data-highlighted]":
        tokens["--accent-solid-foreground"],
    },
    opacity: {
      default: null,
      "[data-disabled]": 0.64,
    },
    pointerEvents: {
      default: null,
      "[data-disabled]": "none",
    },
  },
  itemIndicator: { gridColumnStart: 1 },
  itemText: { gridColumnStart: 2 },
  separator: {
    borderWidth: 0,
    backgroundColor: tokens["--border"],
    blockSize: 1,
    marginBlock: "0.25rem",
    marginInline: "0.5rem",
  },
  label: {
    marginBlockEnd: {
      default: null,
      ':not([data-slot="field"] *)': "0.5rem",
    },
    alignItems: "center",
    color: tokens["--foreground"],
    cursor: "default",
    display: "inline-flex",
    fontSize: {
      default: "1rem",
      "@media (min-width: 640px)": "0.875rem",
    },
    fontWeight: 500,
    gap: "0.5rem",
    lineHeight: {
      default: "1.125rem",
      "@media (min-width: 640px)": "1rem",
    },
  },
  groupLabel: {
    color: tokens["--muted-foreground"],
    fontSize: "0.75rem",
    fontWeight: 500,
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
  },
})

const sizeStyles = {
  default: null,
  lg: styles.triggerLarge,
  sm: styles.triggerSmall,
} as const

type SelectSize = keyof typeof sizeStyles

const defaultPositioning = {
  placement: "bottom-start",
  gutter: 4,
} satisfies NonNullable<
  ComponentProps<typeof SelectPrimitive.Root>["positioning"]
>

function resolvePositioning(
  positioning: ComponentProps<typeof SelectPrimitive.Root>["positioning"],
) {
  return positioning
    ? { ...defaultPositioning, ...positioning }
    : defaultPositioning
}

export function Select<Item>({
  asChild,
  children,
  positioning,
  ...props
}: ComponentProps<typeof SelectPrimitive.Root<Item>>) {
  return (
    <SelectPrimitive.Root
      asChild={asChild}
      positioning={resolvePositioning(positioning)}
      {...mergeStylexProps(stylex.props(styles.root), props)}
    >
      {asChild ? (
        children
      ) : (
        <>
          {children}
          <SelectPrimitive.HiddenSelect />
        </>
      )}
    </SelectPrimitive.Root>
  )
}

export function selectTriggerVariants({
  className,
  size = "default",
}: { className?: string; size?: SelectSize | null } = {}) {
  return clsx(
    stylex.props(styles.trigger, sizeStyles[size ?? "default"]).className,
    className,
  )
}

export const selectTriggerIconClassName = stylex.props(
  styles.triggerIcon,
).className

export type SelectButtonProps = StyleXComponentProps<
  ComponentProps<typeof ark.button>,
  {
    size?: SelectSize | null
  }
>

export function SelectButton({
  xstyle: consumerXstyle,
  className,
  size,
  asChild,
  children,
  ...restProps
}: StyleXComponentProps<SelectButtonProps>) {
  const props = restProps
  const xstyle = consumerXstyle

  const typeValue: ButtonHTMLAttributes<HTMLButtonElement>["type"] = asChild
    ? undefined
    : "button"

  const defaultProps = {
    children: asChild ? (
      children
    ) : (
      <>
        <span {...stylex.props(styles.buttonValue)}>{children}</span>
        <ChevronsUpDownIcon className={selectTriggerIconClassName} />
      </>
    ),
    ...stylexProps(
      className,
      styles.trigger,
      sizeStyles[size ?? "default"],
      styles.button,
      xstyle,
    ),
    "data-slot": "select-button",
    type: typeValue,
  }

  return <ark.button asChild={asChild} {...defaultProps} {...props} />
}

export function SelectTrigger({
  xstyle: consumerXstyle,
  className,
  size = "default",
  asChild,
  children,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof SelectPrimitive.Trigger>,
  { size?: SelectSize | null }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <SelectPrimitive.Trigger
      asChild={asChild}
      data-slot="select-trigger"
      {...mergeStylexProps(
        stylexProps(
          className,
          styles.trigger,
          sizeStyles[size ?? "default"],
          xstyle,
        ),
        props,
      )}
    >
      {asChild ? (
        children
      ) : (
        <>
          {children}
          <SelectPrimitive.Indicator data-slot="select-icon">
            <ChevronsUpDownIcon className={selectTriggerIconClassName} />
          </SelectPrimitive.Indicator>
        </>
      )}
    </SelectPrimitive.Trigger>
  )
}

export function SelectValue({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof SelectPrimitive.ValueText>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <SelectPrimitive.ValueText
      data-slot="select-value"
      {...mergeStylexProps(stylexProps(className, styles.value, xstyle), props)}
    />
  )
}

export function SelectPopup({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  portalProps,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof SelectPrimitive.Content>,
  {
    portalProps?: PortalProps
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <Portal {...portalProps}>
      <SelectPrimitive.Positioner
        {...stylex.props(styles.positioner)}
        data-slot="select-positioner"
      >
        <SelectPrimitive.Content
          asChild={asChild}
          data-slot="select-popup"
          {...mergeStylexProps(
            stylexProps(
              asChild || isCallback(className) ? className : undefined,
              styles.popup,
              asChild && styles.popupSurface,
              asChild && styles.list,
              xstyle,
            ),
            props,
          )}
        >
          {asChild ? (
            children
          ) : (
            <div {...stylex.props(styles.popupSurface)}>
              <SelectPrimitive.List
                {...stylexProps(
                  isString(className) ? className : undefined,
                  styles.list,
                )}
                data-slot="select-list"
                tabIndex={-1}
              >
                {children}
              </SelectPrimitive.List>
            </div>
          )}
        </SelectPrimitive.Content>
      </SelectPrimitive.Positioner>
    </Portal>
  )
}

export function SelectItem({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof SelectPrimitive.Item>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <SelectPrimitive.Item
      asChild={asChild}
      data-slot="select-item"
      {...mergeStylexProps(stylexProps(className, styles.item, xstyle), props)}
    >
      {asChild ? (
        children
      ) : (
        <>
          <SelectPrimitive.ItemIndicator
            {...stylex.props(styles.itemIndicator)}
          >
            <svg
              {...stylex.props(selectSlotStyles.icon)}
              aria-hidden="true"
              fill="none"
              height="24"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M5.252 12.7 10.2 18.63 18.748 5.37" />
            </svg>
          </SelectPrimitive.ItemIndicator>
          <SelectPrimitive.ItemText {...stylex.props(styles.itemText)}>
            {children}
          </SelectPrimitive.ItemText>
        </>
      )}
    </SelectPrimitive.Item>
  )
}

export function SelectSeparator({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ark.hr>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ark.hr
      data-slot="select-separator"
      {...mergeStylexProps(
        stylexProps(className, styles.separator, xstyle),
        props,
      )}
    />
  )
}

export function SelectGroup({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof SelectPrimitive.ItemGroup>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <SelectPrimitive.ItemGroup
      data-slot="select-group"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function SelectLabel({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof SelectPrimitive.Label>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      {...mergeStylexProps(stylexProps(className, styles.label, xstyle), props)}
    />
  )
}

export function SelectGroupLabel({
  className,
  xstyle: consumerXstyle,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof SelectPrimitive.ItemGroupLabel>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <SelectPrimitive.ItemGroupLabel
      data-slot="select-group-label"
      {...mergeStylexProps(
        stylexProps(className, styles.groupLabel, xstyle),
        props,
      )}
    />
  )
}

export { SelectPrimitive, SelectPopup as SelectContent }
