"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps, ReactNode } from "react"

import { ark, useFilter } from "@ark-ui/react"
import { Combobox as ComboboxPrimitive } from "@ark-ui/react/combobox"
import { Portal, type PortalProps } from "@ark-ui/react/portal"
import {
  isCallback,
  isNumber,
  isString,
  mergeStylexProps,
  stylexProps,
} from "@registry/lib/stylex"
import { Input } from "@registry/providers/ark-ui/components/ui/input"
import { ScrollArea } from "@registry/providers/ark-ui/components/ui/scroll-area"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { ChevronsUpDownIcon, XIcon } from "lucide-react"
import { forwardRef } from "react"

export const comboboxSlotStyles = stylex.create({
  icon: {
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    flexShrink: 0,
    pointerEvents: "none",
  },
  chipChild: {
    minBlockSize: { default: "1.75rem", "@media (min-width: 640px)": "1.5rem" },
  },
})

const styles = stylex.create({
  root: { inlineSize: "100%", minInlineSize: 0 },
  inputPadding: {
    paddingInlineStart: {
      default: null,
      ':is([data-slot="combobox-input-group"][data-has-start-addon] input)':
        "calc(2.125rem - 1px)",
    },
    paddingInlineEnd: {
      default: null,
      ':is([data-slot="combobox-input-group"]:has([data-slot$="trigger"], [data-slot$="clear"]) input)':
        "1.75rem",
      ':is([data-slot="combobox-input-group"][data-size="sm"]:has([data-slot$="trigger"], [data-slot$="clear"]) input)':
        "1.625rem",
    },
  },
  trigger: {
    display: {
      default: null,
      ':has(+ [data-slot$="clear"])': "none",
    },
  },
  group: {
    marginBlockStart: {
      default: null,
      ':is(:where([data-slot="autocomplete-group"], [data-slot="combobox-group"]) + *)':
        "0.375rem",
    },
  },
  chipsInput: {
    minBlockSize: { default: "1.75rem", "@media (min-width: 640px)": "1.5rem" },
    color: tokens["--foreground"],
    flex: 1,
    fontSize: { default: "1rem", "@media (min-width: 640px)": "0.875rem" },
    minInlineSize: "3rem",
    outline: "none",
  },
  chipsInputDefault: {
    paddingInlineStart: {
      default: "0.5rem",
      ':is([data-slot="combobox-chip"] + [data-slot="combobox-chips-input"])':
        "0.125rem",
    },
  },
  chipsInputSmall: {
    paddingInlineStart: {
      default: "0.375rem",
      ':is([data-slot="combobox-chip"] + [data-slot="combobox-chips-input"])':
        "0.125rem",
    },
  },
  inputGroup: {
    opacity: {
      default: null,
      ":has(:disabled)": 0.64,
    },
    color: tokens["--foreground"],
    inlineSize: "100%",
    position: "relative",
  },
  addon: {
    alignItems: "center",
    display: "flex",
    insetBlock: 0,
    insetInlineStart: 1,
    opacity: 0.8,
    paddingInlineStart: "calc(0.75rem - 1px)",
    pointerEvents: "none",
    position: "absolute",
    zIndex: 10,
  },
  control: {
    alignItems: "center",
    blockSize: { default: "2rem", "@media (min-width: 640px)": "1.75rem" },
    borderColor: "transparent",
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
    cursor: "pointer",
    display: "inline-flex",
    inlineSize: { default: "2rem", "@media (min-width: 640px)": "1.75rem" },
    insetBlockStart: "50%",
    justifyContent: "center",
    opacity: 0.8,
    outline: "none",
    position: "absolute",
    transform: "translateY(-50%)",
    transitionProperty: "opacity",
    ":hover": { opacity: 1 },
    "::after": {
      content: { default: null, "@media (pointer: coarse)": '""' },
      minBlockSize: { default: null, "@media (pointer: coarse)": "2.75rem" },
      minInlineSize: { default: null, "@media (pointer: coarse)": "2.75rem" },
      position: { default: null, "@media (pointer: coarse)": "absolute" },
    },
  },
  controlDefault: { insetInlineEnd: "0.125rem" },
  controlSmall: { insetInlineEnd: 0 },
  positioner: { userSelect: "none", zIndex: 50 },
  surface: {
    backgroundClip: "padding-box",
    backgroundColor: tokens["--popover"],
    borderRadius: tokens["--radius"],
    boxShadow: tokens["--shadow-md"],
    display: "flex",
    maxBlockSize: "100%",
    maxInlineSize: "var(--available-width)",
    minInlineSize: "var(--reference-width)",
    position: "relative",
    transformOrigin: "var(--transform-origin)",
    transitionProperty: "scale, opacity",
  },
  popup: {
    color: tokens["--popover-foreground"],
    display: { default: "flex", "[hidden]": "none" },
    flex: 1,
    flexDirection: "column",
    maxBlockSize: "min(var(--available-height), 23rem)",
  },
  item: {
    alignItems: "center",
    borderRadius: tokens["--radius-sm"],
    cursor: "default",
    display: "grid",
    fontSize: "0.875rem",
    fontWeight: 450,
    lineHeight: "1.25rem",
    gap: "0.5rem",
    gridTemplateColumns: "1rem 1fr",
    minBlockSize: {
      default: "2rem",
      "@media (pointer: coarse)": "2.75rem",
    },
    outline: "none",
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
    userSelect: "none",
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
  firstColumn: { gridColumnStart: 1 },
  secondColumn: { gridColumnStart: 2 },
  separator: {
    borderWidth: 0,
    backgroundColor: tokens["--border"],
    blockSize: 1,
    marginBlock: "0.25rem",
    marginInline: "0.5rem",
    ":last-child": { display: "none" },
  },
  groupLabel: {
    color: tokens["--muted-foreground"],
    fontSize: "0.75rem",
    fontWeight: 500,
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
  },
  empty: {
    color: tokens["--muted-foreground"],
    fontSize: { default: "1rem", "@media (min-width: 640px)": "0.875rem" },
    textAlign: "center",
    ":not(:empty)": { padding: "0.5rem" },
  },
  list: {
    "[data-has-overflow-y]": { paddingInlineEnd: "0.75rem" },
    ":not(:empty)": { padding: "0.25rem", scrollPaddingBlock: "0.25rem" },
  },
  status: {
    color: tokens["--muted-foreground"],
    fontSize: "0.75rem",
    fontWeight: 500,
    paddingBlock: "0.5rem",
    paddingInline: "0.75rem",
    ":empty": { margin: 0, padding: 0 },
  },
  chips: {
    opacity: {
      default: null,
      ":has(:disabled)": 0.64,
    },
    pointerEvents: {
      default: null,
      ":has(:disabled)": "none",
    },
    backgroundClip: "padding-box",
    backgroundColor: tokens["--control-background"],
    borderColor: {
      default: tokens["--input"],
      ":focus-within": tokens["--ring"],
    },
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: tokens["--shadow-sm"],
      ":focus-within": `0 0 0 3px color-mix(in oklab, var(--ring, currentColor) 24%, transparent)`,
    },
    display: "inline-flex",
    flexWrap: "wrap",
    fontSize: {
      default: "1rem",
      "@media (min-width: 640px)": "0.875rem",
    },
    gap: "0.25rem",
    inlineSize: "100%",
    minBlockSize: "2.5rem",
    outline: "none",
    padding: "calc(0.25rem - 1px)",
    position: "relative",
    transitionProperty: "box-shadow",
  },
  chipsAddon: {
    minBlockSize: { default: "1.75rem", "@media (min-width: 640px)": "1.5rem" },
    alignItems: "center",
    display: "flex",
    flexShrink: 0,
    opacity: 0.8,
    paddingInlineStart: "0.5rem",
  },
  chip: {
    minBlockSize: { default: "1.75rem", "@media (min-width: 640px)": "1.5rem" },
    alignItems: "center",
    backgroundColor: tokens["--accent"],
    borderRadius: "calc(var(--radius) - 1px)",
    color: tokens["--accent-foreground"],
    display: "flex",
    fontSize: { default: "0.875rem", "@media (min-width: 640px)": "0.75rem" },
    fontWeight: 500,
    outline: "none",
    paddingInlineStart: "0.5rem",
  },
  chipRemove: {
    blockSize: "100%",
    cursor: "pointer",
    flexShrink: 0,
    opacity: 0.8,
    paddingInline: "0.375rem",
    ":hover": { opacity: 1 },
  },
})

export const ComboboxContext = ComboboxPrimitive.Context

const defaultPositioning = {
  placement: "bottom-start",
  gutter: 4,
} satisfies NonNullable<
  ComponentProps<typeof ComboboxPrimitive.Root>["positioning"]
>

function resolvePositioning(
  positioning: ComponentProps<typeof ComboboxPrimitive.Root>["positioning"],
) {
  return positioning
    ? { ...defaultPositioning, ...positioning }
    : defaultPositioning
}

export function Combobox<Item>({
  positioning,
  ...props
}: ComponentProps<typeof ComboboxPrimitive.Root<Item>>) {
  return (
    <ComboboxPrimitive.Root
      positioning={resolvePositioning(positioning)}
      {...mergeStylexProps(stylex.props(styles.root), props)}
    />
  )
}

type ComboboxInputProps = StyleXComponentProps<
  Omit<ComponentProps<typeof ComboboxPrimitive.Input>, "ref" | "size">,
  {
    size?: "sm" | "default" | "lg" | number
  }
>

export const ComboboxChipsInput = forwardRef<
  HTMLInputElement,
  ComboboxInputProps
>(function ComboboxChipsInput(
  { xstyle: consumerXstyle, className, size, ...restProps },
  ref,
) {
  const props = restProps
  const xstyle = consumerXstyle

  const sizeValue = size ?? "default"

  return (
    <ComboboxPrimitive.Input
      data-size={isString(sizeValue) ? sizeValue : undefined}
      data-slot="combobox-chips-input"
      ref={ref}
      size={isNumber(sizeValue) ? sizeValue : undefined}
      {...mergeStylexProps(
        stylexProps(
          className,
          styles.chipsInput,
          sizeValue === "sm"
            ? styles.chipsInputSmall
            : styles.chipsInputDefault,
          xstyle,
        ),
        props,
      )}
    />
  )
})

type ComboboxControlInputProps = ComboboxInputProps & {
  showTrigger?: boolean
  showClear?: boolean
  startAddon?: ReactNode
  triggerProps?: ComponentProps<typeof ComboboxPrimitive.Trigger>
  clearProps?: ComponentProps<typeof ComboboxPrimitive.ClearTrigger>
}

/** @internal */
export function ComboboxInputActions({
  showTrigger,
  showClear,
  triggerProps,
  clearProps,
  size,
}: Pick<
  ComboboxControlInputProps,
  "showTrigger" | "showClear" | "triggerProps" | "clearProps" | "size"
>) {
  const controlStyles = stylex.props(
    styles.control,
    size === "sm" ? styles.controlSmall : styles.controlDefault,
  )

  return (
    <>
      {showTrigger ? (
        <ComboboxTrigger {...controlStyles} {...triggerProps}>
          {triggerProps?.children ?? (
            <ark.span data-slot="combobox-icon">
              <ChevronsUpDownIcon {...stylex.props(comboboxSlotStyles.icon)} />
            </ark.span>
          )}
        </ComboboxTrigger>
      ) : null}
      {showClear ? (
        <ComboboxClear {...controlStyles} {...clearProps}>
          {clearProps?.children ?? (
            <XIcon {...stylex.props(comboboxSlotStyles.icon)} />
          )}
        </ComboboxClear>
      ) : null}
    </>
  )
}

export const ComboboxInput = forwardRef<
  HTMLInputElement,
  ComboboxControlInputProps
>(function ComboboxInput(
  {
    xstyle: consumerXstyle,
    className,
    showTrigger = true,
    showClear = false,
    startAddon,
    size,
    triggerProps,
    clearProps,
    asChild,
    ...restProps
  },
  ref,
) {
  const props = restProps
  const xstyle = consumerXstyle

  const sizeValue = size ?? "default"

  if (asChild) {
    return (
      <ComboboxPrimitive.Input
        asChild
        data-size={isString(sizeValue) ? sizeValue : undefined}
        data-slot="combobox-input"
        ref={ref}
        size={isNumber(sizeValue) ? sizeValue : undefined}
        {...mergeStylexProps(
          stylexProps(className, styles.inputPadding, xstyle),
          props,
        )}
      />
    )
  }

  return (
    <ComboboxPrimitive.Control
      {...stylex.props(styles.inputGroup)}
      data-has-start-addon={startAddon ? "" : undefined}
      data-size={isString(sizeValue) ? sizeValue : undefined}
      data-slot="combobox-input-group"
    >
      {startAddon ? (
        <div
          aria-hidden="true"
          {...stylex.props(styles.addon)}
          data-slot="combobox-start-addon"
        >
          {startAddon}
        </div>
      ) : null}
      <ComboboxPrimitive.Input
        className={className}
        data-slot="combobox-input"
        ref={ref}
        asChild
        {...props}
      >
        <Input
          nativeInput
          size={sizeValue}
          xstyle={[styles.inputPadding, xstyle]}
        />
      </ComboboxPrimitive.Input>
      <ComboboxInputActions
        showTrigger={showTrigger}
        showClear={showClear}
        triggerProps={triggerProps}
        clearProps={clearProps}
        size={sizeValue}
      />
    </ComboboxPrimitive.Control>
  )
})

export function ComboboxTrigger({
  xstyle: consumerXstyle,
  className,
  children,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ComboboxPrimitive.Trigger>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ComboboxPrimitive.Trigger
      aria-label={props["aria-label"] ?? "Toggle suggestions"}

      data-slot="combobox-trigger"
      {...mergeStylexProps(
        stylexProps(className, styles.trigger, xstyle),
        props,
      )}
    >
      {children}
    </ComboboxPrimitive.Trigger>
  )
}

export function ComboboxPopup({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  portalProps,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ComboboxPrimitive.Content>,
  {
    portalProps?: PortalProps
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const content = (
    <ComboboxPrimitive.Content
      asChild={asChild}
      data-slot="combobox-popup"
      {...mergeStylexProps(
        stylexProps(
          asChild || isCallback(className) ? className : undefined,
          asChild && styles.surface,
          styles.popup,
          xstyle,
        ),
        props,
      )}
    >
      {children}
    </ComboboxPrimitive.Content>
  )

  return (
    <Portal {...portalProps}>
      <ComboboxPrimitive.Positioner
        {...stylex.props(styles.positioner)}
        data-slot="combobox-positioner"
      >
        {asChild ? (
          content
        ) : (
          <span
            {...stylexProps(
              isString(className) ? className : undefined,
              styles.surface,
            )}
          >
            {content}
          </span>
        )}
      </ComboboxPrimitive.Positioner>
    </Portal>
  )
}

export function ComboboxItem({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ComboboxPrimitive.Item>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ComboboxPrimitive.Item
      asChild={asChild}
      data-slot="combobox-item"
      {...mergeStylexProps(stylexProps(className, styles.item, xstyle), props)}
    >
      {asChild ? (
        children
      ) : (
        <>
          <ComboboxPrimitive.ItemIndicator
            {...stylex.props(styles.firstColumn)}
          >
            <svg
              {...stylex.props(comboboxSlotStyles.icon)}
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
          </ComboboxPrimitive.ItemIndicator>
          <div {...stylex.props(styles.secondColumn)}>{children}</div>
        </>
      )}
    </ComboboxPrimitive.Item>
  )
}

export function ComboboxSeparator({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ark.hr>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ark.hr
      data-slot="combobox-separator"
      {...mergeStylexProps(
        stylexProps(className, styles.separator, xstyle),
        props,
      )}
    />
  )
}

export function ComboboxGroup({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ComboboxPrimitive.ItemGroup>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ComboboxPrimitive.ItemGroup
      data-slot="combobox-group"
      {...mergeStylexProps(stylexProps(className, styles.group, xstyle), props)}
    />
  )
}

export function ComboboxGroupLabel({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ComboboxPrimitive.ItemGroupLabel>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ComboboxPrimitive.ItemGroupLabel
      data-slot="combobox-group-label"
      {...mergeStylexProps(
        stylexProps(className, styles.groupLabel, xstyle),
        props,
      )}
    />
  )
}

export function ComboboxEmpty({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ComboboxPrimitive.Empty>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      {...mergeStylexProps(stylexProps(className, styles.empty, xstyle), props)}
    />
  )
}

export function ComboboxRow({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ark.div>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ark.div
      data-slot="combobox-row"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export const ComboboxValue: typeof ComboboxPrimitive.Context =
  ComboboxPrimitive.Context

export function ComboboxList({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ComboboxPrimitive.List>>) {
  const props = restProps
  const xstyle = consumerXstyle

  const list = (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      {...mergeStylexProps(stylexProps(className, styles.list, xstyle), props)}
    />
  )

  if (props.asChild) return list

  return (
    <ScrollArea overscrollContain scrollbarGutter scrollFade>
      {list}
    </ScrollArea>
  )
}

export function ComboboxClear({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ComboboxPrimitive.ClearTrigger>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ComboboxPrimitive.ClearTrigger
      data-slot="combobox-clear"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function ComboboxStatus({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ark.div>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ark.div
      data-slot="combobox-status"
      {...mergeStylexProps(
        stylexProps(className, styles.status, xstyle),
        props,
      )}
    />
  )
}

export const ComboboxCollection = ComboboxPrimitive.Context

export function ComboboxChips({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  startAddon,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ark.div>,
  {
    startAddon?: ReactNode
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ark.div
      asChild={asChild}
      data-slot="combobox-chips"
      {...mergeStylexProps(stylexProps(className, styles.chips, xstyle), props)}
    >
      {asChild ? (
        children
      ) : (
        <>
          {startAddon ? (
            <div
              aria-hidden="true"
              {...stylex.props(styles.chipsAddon)}
              data-slot="combobox-start-addon"
            >
              {startAddon}
            </div>
          ) : null}
          {children}
        </>
      )}
    </ark.div>
  )
}

function getChipRemoveProps(
  combobox: { clearValue: (value: string) => void },
  value: string,
  removeProps: ComponentProps<typeof ark.button> | undefined,
) {
  function handleRemove() {
    combobox.clearValue(value)
  }

  return { onClick: handleRemove, ...removeProps }
}

export function ComboboxChip({
  className,
  xstyle: consumerXstyle,
  asChild,
  children,
  removeProps,
  value,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ark.span>,
  {
    removeProps?: ComponentProps<typeof ark.button>
    value: string
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ark.span
      asChild={asChild}
      data-slot="combobox-chip"
      {...mergeStylexProps(stylexProps(className, styles.chip, xstyle), props)}
    >
      {asChild ? (
        children
      ) : (
        <>
          {children}
          <ComboboxPrimitive.Context>
            {(combobox) => (
              <ComboboxChipRemove
                {...getChipRemoveProps(combobox, value, removeProps)}
              />
            )}
          </ComboboxPrimitive.Context>
        </>
      )}
    </ark.span>
  )
}

export function ComboboxChipRemove({
  className,
  xstyle: consumerXstyle,
  asChild,
  children,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ark.button>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ark.button
      asChild={asChild}
      type={asChild ? undefined : "button"}
      aria-label="Remove"

      data-slot="combobox-chip-remove"
      {...mergeStylexProps(
        stylexProps(className, styles.chipRemove, xstyle),
        props,
      )}
    >
      {asChild
        ? children
        : (children ?? <XIcon {...stylex.props(comboboxSlotStyles.icon)} />)}
    </ark.button>
  )
}

export const useComboboxFilter = useFilter

export { ComboboxPrimitive }
