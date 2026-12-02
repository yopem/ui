"use client"

import type { StyleXComponentProps, StyleXProps } from "@registry/lib/stylex"
import type { ComponentProps, ReactNode } from "react"

import { ark, useFilter } from "@ark-ui/react"
import { Combobox as AutocompletePrimitive } from "@ark-ui/react/combobox"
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

export const autocompleteSlotStyles = stylex.create({
  icon: {
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    flexShrink: 0,
    pointerEvents: "none",
  },
})

const styles = stylex.create({
  root: { inlineSize: "100%", minInlineSize: 0 },
  inputPadding: {
    paddingInlineStart: {
      default: null,
      ':is([data-slot="autocomplete-input-group"][data-has-start-addon] input)':
        "calc(2.75rem - 1px)",
    },
    paddingInlineEnd: {
      default: null,
      ':is([data-slot="autocomplete-input-group"]:has([data-slot$="trigger"], [data-slot$="clear"]) input)':
        "1.75rem",
      ':is([data-slot="autocomplete-input-group"][data-size="sm"]:has([data-slot$="trigger"], [data-slot$="clear"]) input)':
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
    transitionProperty: "color, background-color, box-shadow, opacity",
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
    borderColor: tokens["--border"],
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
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
    color: tokens["--foreground"],
    display: { default: "flex", "[hidden]": "none" },
    flex: 1,
    flexDirection: "column",
    maxBlockSize: "min(var(--available-height), 23rem)",
  },
  item: {
    alignItems: "center",
    borderRadius: tokens["--radius"],
    cursor: "default",
    display: "flex",
    fontSize: { default: "1rem", "@media (min-width: 640px)": "0.875rem" },
    minBlockSize: { default: "2rem", "@media (min-width: 640px)": "1.75rem" },
    outline: "none",
    paddingBlock: "0.25rem",
    paddingInline: "0.5rem",
    userSelect: "none",
    "[data-highlighted]": {
      backgroundColor: tokens["--accent"],
      color: tokens["--accent-foreground"],
    },
    "[data-disabled]": { opacity: 0.64, pointerEvents: "none" },
  },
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
})

const defaultPositioning = {
  placement: "bottom-start",
  gutter: 4,
} satisfies NonNullable<
  ComponentProps<typeof AutocompletePrimitive.Root>["positioning"]
>

function resolvePositioning(
  positioning: ComponentProps<typeof AutocompletePrimitive.Root>["positioning"],
) {
  return positioning
    ? { ...defaultPositioning, ...positioning }
    : defaultPositioning
}

export function Autocomplete<Item>({
  positioning,
  ...props
}: ComponentProps<typeof AutocompletePrimitive.Root<Item>>) {
  return (
    <AutocompletePrimitive.Root
      positioning={resolvePositioning(positioning)}
      {...mergeStylexProps(stylex.props(styles.root), props)}
    />
  )
}

type AutocompleteInputProps = StyleXComponentProps<
  Omit<ComponentProps<typeof AutocompletePrimitive.Input>, "ref" | "size">,
  {
    showTrigger?: boolean
    showClear?: boolean
    startAddon?: ReactNode
    controlXstyle?: StyleXProps["xstyle"]
    size?: "sm" | "default" | "lg" | number
    triggerProps?: ComponentProps<typeof AutocompletePrimitive.Trigger>
    clearProps?: ComponentProps<typeof AutocompletePrimitive.ClearTrigger>
  }
>

/** @internal */
export function AutocompleteInputActions({
  showTrigger,
  showClear,
  triggerProps,
  clearProps,
  size,
}: Pick<
  AutocompleteInputProps,
  "showTrigger" | "showClear" | "triggerProps" | "clearProps" | "size"
>) {
  const controlStyles = stylex.props(
    styles.control,
    size === "sm" ? styles.controlSmall : styles.controlDefault,
  )

  return (
    <>
      {showTrigger ? (
        <AutocompleteTrigger {...controlStyles} {...triggerProps}>
          {triggerProps?.children ?? (
            <ark.span data-slot="autocomplete-icon">
              <ChevronsUpDownIcon
                {...stylex.props(autocompleteSlotStyles.icon)}
              />
            </ark.span>
          )}
        </AutocompleteTrigger>
      ) : null}
      {showClear ? (
        <AutocompleteClear {...controlStyles} {...clearProps}>
          {clearProps?.children ?? (
            <XIcon {...stylex.props(autocompleteSlotStyles.icon)} />
          )}
        </AutocompleteClear>
      ) : null}
    </>
  )
}

export const AutocompleteInput = forwardRef<
  HTMLInputElement,
  AutocompleteInputProps
>(function AutocompleteInput(
  {
    xstyle: consumerXstyle,
    className,
    showTrigger = false,
    showClear = false,
    startAddon,
    controlXstyle,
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
      <AutocompletePrimitive.Input
        asChild
        data-size={isString(sizeValue) ? sizeValue : undefined}
        data-slot="autocomplete-input"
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
    <AutocompletePrimitive.Control
      {...stylex.props(styles.inputGroup)}
      data-has-start-addon={startAddon ? "" : undefined}
      data-size={isString(sizeValue) ? sizeValue : undefined}
      data-slot="autocomplete-input-group"
    >
      {startAddon ? (
        <div
          aria-hidden="true"
          {...stylex.props(styles.addon)}
          data-slot="autocomplete-start-addon"
        >
          {startAddon}
        </div>
      ) : null}
      <AutocompletePrimitive.Input
        className={className}
        data-slot="autocomplete-input"
        ref={ref}
        asChild
        {...props}
      >
        <Input
          nativeInput
          controlXstyle={controlXstyle}
          size={sizeValue}
          xstyle={[styles.inputPadding, xstyle]}
        />
      </AutocompletePrimitive.Input>
      <AutocompleteInputActions
        showTrigger={showTrigger}
        showClear={showClear}
        triggerProps={triggerProps}
        clearProps={clearProps}
        size={sizeValue}
      />
    </AutocompletePrimitive.Control>
  )
})

export function AutocompletePopup({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  portalProps,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof AutocompletePrimitive.Content>,
  {
    portalProps?: PortalProps
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const content = (
    <AutocompletePrimitive.Content
      asChild={asChild}
      data-slot="autocomplete-popup"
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
    </AutocompletePrimitive.Content>
  )

  return (
    <Portal {...portalProps}>
      <AutocompletePrimitive.Positioner
        {...stylex.props(styles.positioner)}
        data-slot="autocomplete-positioner"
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
      </AutocompletePrimitive.Positioner>
    </Portal>
  )
}

export function AutocompleteItem({
  xstyle: consumerXstyle,
  className,
  children,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof AutocompletePrimitive.Item>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <AutocompletePrimitive.Item
      data-slot="autocomplete-item"
      {...mergeStylexProps(stylexProps(className, styles.item, xstyle), props)}
    >
      {children}
    </AutocompletePrimitive.Item>
  )
}

export function AutocompleteSeparator({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ark.hr>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ark.hr
      data-slot="autocomplete-separator"
      {...mergeStylexProps(
        stylexProps(className, styles.separator, xstyle),
        props,
      )}
    />
  )
}

export function AutocompleteGroup({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof AutocompletePrimitive.ItemGroup>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <AutocompletePrimitive.ItemGroup
      data-slot="autocomplete-group"
      {...mergeStylexProps(stylexProps(className, styles.group, xstyle), props)}
    />
  )
}

export function AutocompleteGroupLabel({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof AutocompletePrimitive.ItemGroupLabel>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <AutocompletePrimitive.ItemGroupLabel
      data-slot="autocomplete-group-label"
      {...mergeStylexProps(
        stylexProps(className, styles.groupLabel, xstyle),
        props,
      )}
    />
  )
}

export function AutocompleteEmpty({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof AutocompletePrimitive.Empty>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <AutocompletePrimitive.Empty
      data-slot="autocomplete-empty"
      {...mergeStylexProps(stylexProps(className, styles.empty, xstyle), props)}
    />
  )
}

export function AutocompleteRow({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ark.div>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ark.div
      data-slot="autocomplete-row"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export const AutocompleteValue: typeof AutocompletePrimitive.Context =
  AutocompletePrimitive.Context

export function AutocompleteList({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof AutocompletePrimitive.List>>) {
  const props = restProps
  const xstyle = consumerXstyle

  const list = (
    <AutocompletePrimitive.List
      data-slot="autocomplete-list"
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

export function AutocompleteClear({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof AutocompletePrimitive.ClearTrigger>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <AutocompletePrimitive.ClearTrigger
      asChild={asChild}
      data-slot="autocomplete-clear"
      {...mergeStylexProps(
        stylexProps(className, styles.control, xstyle),
        props,
      )}
    >
      {asChild
        ? children
        : (children ?? (
            <XIcon {...stylex.props(autocompleteSlotStyles.icon)} />
          ))}
    </AutocompletePrimitive.ClearTrigger>
  )
}

export function AutocompleteStatus({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ark.div>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ark.div
      data-slot="autocomplete-status"
      {...mergeStylexProps(
        stylexProps(className, styles.status, xstyle),
        props,
      )}
    />
  )
}

export const AutocompleteCollection = AutocompletePrimitive.Context

export function AutocompleteTrigger({
  xstyle: consumerXstyle,
  className,
  children,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof AutocompletePrimitive.Trigger>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <AutocompletePrimitive.Trigger
      data-slot="autocomplete-trigger"
      {...mergeStylexProps(
        stylexProps(className, styles.trigger, xstyle),
        props,
      )}
    >
      {children}
    </AutocompletePrimitive.Trigger>
  )
}

export const useAutocompleteFilter = useFilter

export { AutocompletePrimitive }
