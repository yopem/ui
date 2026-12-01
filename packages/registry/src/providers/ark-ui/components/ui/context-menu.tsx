"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import { Menu as ContextMenuPrimitive } from "@ark-ui/react/menu"
import { Portal, type PortalProps } from "@ark-ui/react/portal"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { ChevronRightIcon } from "lucide-react"

export const contextMenuSlotStyles = stylex.create({
  icon: {
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    flexShrink: 0,
    pointerEvents: "none",
  },
})

const styles = stylex.create({
  positioner: { zIndex: 50 },
  popup: {
    "[hidden]": { display: "none" },
    backgroundClip: "padding-box",
    backgroundColor: tokens["--popover"],
    borderRadius: tokens["--radius"],
    boxShadow: tokens["--shadow-md"],
    display: "flex",
    minInlineSize: "8rem",
    outline: "none",
    position: "relative",
    transformOrigin: "var(--transform-origin)",
    ":focus": { outline: "none" },
  },
  popupViewport: {
    inlineSize: "100%",
    maxBlockSize: "var(--available-height)",
    overflowY: "auto",
    padding: "0.25rem",
  },
  item: {
    alignItems: "center",
    borderRadius: tokens["--radius-sm"],
    color: tokens["--popover-foreground"],
    cursor: "default",
    display: "flex",
    fontSize: "0.875rem",
    gap: "0.5rem",
    minBlockSize: { default: "2rem", "@media (pointer: coarse)": "2.75rem" },
    outline: "none",
    paddingBlock: "0.25rem",
    paddingInline: "0.5rem",
    userSelect: "none",
    "[data-highlighted]": {
      backgroundColor: tokens["--accent"],
      color: tokens["--accent-foreground"],
    },
    "[data-variant=destructive]": { color: tokens["--destructive-foreground"] },
    "[data-disabled]": { opacity: 0.64, pointerEvents: "none" },
    "[data-inset]": { paddingInlineStart: "2rem" },
  },
  choiceItem: {
    alignItems: "center",
    borderRadius: tokens["--radius-sm"],
    color: tokens["--popover-foreground"],
    cursor: "default",
    display: "grid",
    fontSize: "0.875rem",
    gap: "0.5rem",
    minBlockSize: { default: "2rem", "@media (pointer: coarse)": "2.75rem" },
    outline: "none",
    paddingBlock: "0.25rem",
    paddingInlineStart: "0.5rem",
    userSelect: "none",
    "[data-highlighted]": {
      backgroundColor: tokens["--accent"],
      color: tokens["--accent-foreground"],
    },
    "[data-disabled]": { opacity: 0.64, pointerEvents: "none" },
  },
  choiceDefault: {
    gridTemplateColumns: "0.75rem 1fr",
    paddingInlineEnd: "1rem",
  },
  choiceSwitch: {
    columnGap: "1rem",
    gridTemplateColumns: "1fr auto",
    paddingInlineEnd: "0.375rem",
  },
  choiceContent: { gridColumnStart: 2 },
  choiceContentFirst: { gridColumnStart: 1 },
  indicator: {
    color: tokens["--accent-solid"],
    gridColumnStart: 1,
    marginInlineStart: "-0.125rem",
  },
  switch: {
    alignItems: "center",
    backgroundColor: tokens["--accent"],
    blockSize: "18px",
    borderColor: "transparent",
    borderRadius: "9999px",
    borderStyle: "solid",
    borderWidth: 2,
    display: "inline-flex",
    flexShrink: 0,
    inlineSize: "37px",
    transition: "background-color .2s",
    ':is([data-slot="context-menu-checkbox-item"][data-state="checked"] [data-slot="context-menu-switch"])':
      { backgroundColor: tokens["--accent-solid"] },
  },
  switchThumb: {
    backgroundColor: {
      default: tokens["--muted-foreground"],
      ':is([data-slot="context-menu-checkbox-item"][data-state=checked] [data-slot="context-menu-switch-thumb"])':
        tokens["--accent-solid-foreground"],
    },
    blockSize: "8px",
    inlineSize: "8px",
    borderRadius: "9999px",
    boxShadow: tokens["--shadow-sm"],
    display: "block",
    pointerEvents: "none",
    transform: {
      default: "translateX(4px)",
      ':is([data-slot="context-menu-checkbox-item"][data-state=checked] [data-slot="context-menu-switch-thumb"])':
        "translateX(22px)",
      ":dir(rtl)": "translateX(-4px)",
      ':is([data-slot="context-menu-checkbox-item"][data-state=checked] [data-slot="context-menu-switch-thumb"]):dir(rtl)':
        "translateX(-22px)",
    },
    transition: "transform .15s",
  },
  label: {
    color: tokens["--muted-foreground"],
    fontSize: "0.75rem",
    fontWeight: 500,
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
    "[data-inset]": {
      paddingInlineStart: {
        default: "2.25rem",
        "@media (min-width: 640px)": "2rem",
      },
    },
  },
  separator: {
    backgroundColor: tokens["--card-border"],
    blockSize: 1,
    marginBlock: "0.25rem",
    marginInline: "0.5rem",
  },
  shortcut: {
    color: tokens["--muted-foreground"],
    fontFamily: tokens["--font-mono"],
    fontSize: "0.75rem",
    fontWeight: 500,
    marginInlineStart: "auto",
  },
  subTrigger: {
    alignItems: "center",
    borderRadius: tokens["--radius-sm"],
    color: tokens["--popover-foreground"],
    display: "flex",
    fontSize: "0.875rem",
    gap: "0.5rem",
    minBlockSize: { default: "2rem", "@media (pointer: coarse)": "2.75rem" },
    outline: "none",
    paddingBlock: "0.25rem",
    paddingInline: "0.5rem",
    "[data-highlighted]": {
      backgroundColor: tokens["--accent"],
      color: tokens["--accent-foreground"],
    },
    "[data-popup-open]": {
      backgroundColor: tokens["--accent"],
      color: tokens["--accent-foreground"],
    },
    "[data-disabled]": { opacity: 0.64, pointerEvents: "none" },
    "[data-inset]": { paddingInlineStart: "2rem" },
  },
  subIcon: {
    marginInlineEnd: "-0.125rem",
    marginInlineStart: "auto",
    opacity: 0.8,
  },
})

const defaultPositioning = { gutter: 4 } satisfies NonNullable<
  ContextMenuPrimitive.RootProps["positioning"]
>

function resolvePositioning(
  positioning: ContextMenuPrimitive.RootProps["positioning"],
) {
  return positioning
    ? { ...defaultPositioning, ...positioning }
    : defaultPositioning
}

export function ContextMenu({
  positioning,
  ...props
}: ContextMenuPrimitive.RootProps) {
  return (
    <ContextMenuPrimitive.Root
      positioning={resolvePositioning(positioning)}
      {...props}
    />
  )
}

export const ContextMenuPortal: typeof Portal = Portal

export function ContextMenuTrigger({
  xstyle: consumerXstyle,
  className,
  children,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ContextMenuPrimitive.ContextTrigger>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ContextMenuPrimitive.ContextTrigger
      data-slot="context-menu-trigger"
      tabIndex={0}
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    >
      {children}
    </ContextMenuPrimitive.ContextTrigger>
  )
}

export function ContextMenuPopup({
  xstyle: consumerXstyle,
  children,
  asChild,
  className,
  portalProps,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ContextMenuPrimitive.Content>,
  {
    portalProps?: PortalProps
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ContextMenuPortal {...portalProps}>
      <ContextMenuPrimitive.Positioner
        {...stylex.props(styles.positioner)}
        data-slot="context-menu-positioner"
      >
        <ContextMenuPrimitive.Content
          asChild={asChild}
          data-slot="context-menu-popup"
          {...mergeStylexProps(
            stylexProps(className, styles.popup, xstyle),
            props,
          )}
        >
          {asChild ? (
            children
          ) : (
            <div {...stylex.props(styles.popupViewport)}>{children}</div>
          )}
        </ContextMenuPrimitive.Content>
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPortal>
  )
}

export function ContextMenuGroup({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ContextMenuPrimitive.ItemGroup>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ContextMenuPrimitive.ItemGroup
      data-slot="context-menu-group"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function ContextMenuItem({
  xstyle: consumerXstyle,
  className,
  inset,
  variant = "default",
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ContextMenuPrimitive.Item>,
  {
    inset?: boolean
    variant?: "default" | "destructive"
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ContextMenuPrimitive.Item
      data-inset={inset}
      data-slot="context-menu-item"
      data-variant={variant}
      {...mergeStylexProps(stylexProps(className, styles.item, xstyle), props)}
    />
  )
}

export function ContextMenuLinkItem({
  xstyle: consumerXstyle,
  className,
  inset,
  variant = "default",
  closeOnSelect = true,
  children,
  asChild,
  href,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ContextMenuPrimitive.Item>,
  {
    inset?: boolean
    variant?: "default" | "destructive"
  } & (
    | { asChild: true; href?: undefined }
    | { asChild?: boolean; href: string }
  )
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ContextMenuPrimitive.Item
      asChild
      closeOnSelect={closeOnSelect}
      data-inset={inset}
      data-slot="context-menu-link-item"
      data-variant={variant}
      {...mergeStylexProps(stylexProps(className, styles.item, xstyle), props)}
    >
      {asChild ? children : <a href={href}>{children}</a>}
    </ContextMenuPrimitive.Item>
  )
}

export function ContextMenuCheckboxItem({
  xstyle: consumerXstyle,
  className,
  children,
  asChild,
  checked,
  variant = "default",
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ContextMenuPrimitive.CheckboxItem>,
  {
    variant?: "default" | "switch"
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ContextMenuPrimitive.CheckboxItem
      asChild={asChild}
      checked={checked}
      data-slot="context-menu-checkbox-item"
      data-variant={variant}
      {...mergeStylexProps(
        stylexProps(
          className,
          styles.choiceItem,
          variant === "switch" ? styles.choiceSwitch : styles.choiceDefault,
          xstyle,
        ),
        props,
      )}
    >
      {asChild ? (
        children
      ) : variant === "switch" ? (
        <>
          <span {...stylex.props(styles.choiceContentFirst)}>{children}</span>
          <ark.span
            data-slot="context-menu-switch"
            {...stylex.props(styles.switch)}
          >
            <span
              {...stylex.props(styles.switchThumb)}
              data-slot="context-menu-switch-thumb"
            />
          </ark.span>
        </>
      ) : (
        <>
          <ContextMenuPrimitive.ItemIndicator
            {...stylex.props(styles.indicator)}
          >
            <svg
              {...stylex.props(contextMenuSlotStyles.icon)}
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
          </ContextMenuPrimitive.ItemIndicator>
          <span {...stylex.props(styles.choiceContent)}>{children}</span>
        </>
      )}
    </ContextMenuPrimitive.CheckboxItem>
  )
}

export function ContextMenuRadioGroup({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ContextMenuPrimitive.RadioItemGroup>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ContextMenuPrimitive.RadioItemGroup
      data-slot="context-menu-radio-group"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function ContextMenuRadioItem({
  xstyle: consumerXstyle,
  className,
  children,
  asChild,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ContextMenuPrimitive.RadioItem>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ContextMenuPrimitive.RadioItem
      asChild={asChild}
      data-slot="context-menu-radio-item"
      {...mergeStylexProps(
        stylexProps(className, styles.choiceItem, styles.choiceDefault, xstyle),
        props,
      )}
    >
      {asChild ? (
        children
      ) : (
        <>
          <ContextMenuPrimitive.ItemIndicator
            {...stylex.props(styles.indicator)}
          >
            <svg
              {...stylex.props(contextMenuSlotStyles.icon)}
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
          </ContextMenuPrimitive.ItemIndicator>
          <span {...stylex.props(styles.choiceContent)}>{children}</span>
        </>
      )}
    </ContextMenuPrimitive.RadioItem>
  )
}

export function ContextMenuGroupLabel({
  xstyle: consumerXstyle,
  className,
  inset,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ContextMenuPrimitive.ItemGroupLabel>,
  { inset?: boolean }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ContextMenuPrimitive.ItemGroupLabel
      data-inset={inset}
      data-slot="context-menu-label"
      {...mergeStylexProps(stylexProps(className, styles.label, xstyle), props)}
    />
  )
}

export function ContextMenuSeparator({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ContextMenuPrimitive.Separator>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      {...mergeStylexProps(
        stylexProps(className, styles.separator, xstyle),
        props,
      )}
    />
  )
}

export function ContextMenuShortcut({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<"kbd">>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <kbd
      data-slot="context-menu-shortcut"
      {...mergeStylexProps(
        stylexProps(className, styles.shortcut, xstyle),
        props,
      )}
    />
  )
}

export function ContextMenuSub(props: ContextMenuPrimitive.RootProps) {
  return <ContextMenuPrimitive.Root data-slot="context-menu-sub" {...props} />
}

export function ContextMenuSubTrigger({
  xstyle: consumerXstyle,
  className,
  inset,
  children,
  asChild,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ContextMenuPrimitive.TriggerItem>,
  {
    inset?: boolean
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ContextMenuPrimitive.TriggerItem
      asChild={asChild}
      data-inset={inset}
      data-slot="context-menu-sub-trigger"
      {...mergeStylexProps(
        stylexProps(className, styles.subTrigger, xstyle),
        props,
      )}
    >
      {asChild ? (
        children
      ) : (
        <>
          {children}
          <ChevronRightIcon
            {...stylex.props(contextMenuSlotStyles.icon, styles.subIcon)}
          />
        </>
      )}
    </ContextMenuPrimitive.TriggerItem>
  )
}

export function ContextMenuSubPopup({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ContextMenuPrimitive.Content>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ContextMenuPopup
      className={className}
      xstyle={xstyle}
      data-slot="context-menu-sub-content"
      {...props}
    />
  )
}

export { ContextMenuPrimitive }
