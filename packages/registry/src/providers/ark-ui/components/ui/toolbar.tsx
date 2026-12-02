"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type {
  ComponentProps,
  FocusEvent,
  KeyboardEvent,
  MouseEvent,
} from "react"

import { ark } from "@ark-ui/react"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useRef } from "react"

const ToolbarPrimitive = {
  Root: ark.div,
  Button: ark.button,
  Link: ark.a,
  Input: ark.input,
  Group: ark.div,
  Separator: ark.hr,
}

const styles = stylex.create({
  root: {
    backgroundColor: tokens["--card"],
    borderColor: tokens["--border"],
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
    color: tokens["--card-foreground"],
    display: "flex",
    gap: "0.5rem",
    padding: "0.5rem",
    position: "relative",
  },
  column: { flexDirection: "column" },
  group: {
    alignItems: "center",
    display: "flex",
    flexDirection: "inherit",
    gap: "0.25rem",
  },
  separator: {
    backgroundColor: tokens["--border"],
    borderWidth: 0,
    flexShrink: 0,
  },
  horizontal: { blockSize: 1, inlineSize: "100%", marginBlock: "0.125rem" },
  vertical: { alignSelf: "stretch", inlineSize: 1, marginBlock: "0.375rem" },
})

const commandSelector = "[data-toolbar-command]"

function getCommands(toolbar: HTMLElement) {
  return Array.from(
    toolbar.querySelectorAll<HTMLElement>(commandSelector),
  ).filter((command) => command.closest('[role="toolbar"]') === toolbar)
}

function isEnabled(toolbar: HTMLElement, command: HTMLElement) {
  return (
    !command.matches(":disabled, a:not([href])") &&
    !toolbar.contains(
      command.closest('[aria-disabled="true"], [hidden], [inert]'),
    )
  )
}

function getCommand(toolbar: HTMLElement, target: EventTarget) {
  if (
    !(target instanceof Element) ||
    target.closest('[role="toolbar"]') !== toolbar
  ) {
    return null
  }

  return target.closest<HTMLElement>(commandSelector)
}

function syncTabStop(toolbar: HTMLElement, focused?: HTMLElement) {
  const commands = getCommands(toolbar)
  const enabled = commands.filter((command) => isEnabled(toolbar, command))

  const active =
    focused ??
    enabled.find((command) => command.getAttribute("tabindex") === "0") ??
    enabled[0]

  for (const command of commands) {
    const tabIndex = command === active ? "0" : "-1"

    if (command.getAttribute("tabindex") !== tabIndex)
      command.setAttribute("tabindex", tabIndex)
  }
}

function observeToolbar(toolbar: HTMLDivElement) {
  syncTabStop(toolbar)

  const observer = new MutationObserver(() => syncTabStop(toolbar))
  observer.observe(toolbar, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: [
      "aria-disabled",
      "disabled",
      "hidden",
      "href",
      "inert",
      "tabindex",
    ],
  })

  return () => observer.disconnect()
}

function navigateToolbar(event: KeyboardEvent<HTMLDivElement>) {
  const toolbar = event.currentTarget
  const command = getCommand(toolbar, event.target)

  if (
    event.defaultPrevented ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    !command ||
    event.target !== command
  ) {
    return
  }

  const commands = getCommands(toolbar).filter((item) =>
    isEnabled(toolbar, item),
  )

  const index = commands.indexOf(command)

  if (index < 0) return

  const { key } = event
  let next: HTMLElement | undefined

  if (key === "Home") next = commands[0]
  else if (key === "End") next = commands.at(-1)
  else {
    const vertical = toolbar.getAttribute("aria-orientation") === "vertical"
    const rtl = !vertical && getComputedStyle(toolbar).direction === "rtl"
    const forward = vertical ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight"
    const backward = vertical ? "ArrowUp" : rtl ? "ArrowRight" : "ArrowLeft"

    if (key !== forward && key !== backward) return

    const offset = key === forward ? 1 : -1
    next = commands[(index + offset + commands.length) % commands.length]
  }

  event.preventDefault()
  next?.focus()
}

function attachToolbar(
  element: HTMLDivElement,
  ref: ComponentProps<typeof ToolbarPrimitive.Root>["ref"],
) {
  const stopObserving = observeToolbar(element)
  const cleanup = ref instanceof Function ? ref(element) : undefined

  if (ref && !(ref instanceof Function)) ref.current = element

  return function detachToolbar() {
    stopObserving()

    if (cleanup) cleanup()
    else if (ref instanceof Function) ref(null)
    else if (ref) ref.current = null
  }
}

/** @internal */
export function useToolbarHandlers({
  onClickCapture,
  onFocus,
  onKeyDown,
  onKeyDownCapture,
  ref,
}: Pick<
  ComponentProps<typeof ToolbarPrimitive.Root>,
  "onClickCapture" | "onFocus" | "onKeyDown" | "onKeyDownCapture" | "ref"
>) {
  const detach = useRef<() => void>(undefined)

  function setToolbar(element: HTMLDivElement | null) {
    if (!element) {
      detach.current?.()
      detach.current = undefined

      return
    }

    detach.current = attachToolbar(element, ref)
  }

  function handleClickCapture(event: MouseEvent<HTMLDivElement>) {
    const command = getCommand(event.currentTarget, event.target)

    if (command?.closest('[aria-disabled="true"]')) {
      event.preventDefault()
      event.stopPropagation()

      return
    }

    onClickCapture?.(event)
  }

  function handleFocus(event: FocusEvent<HTMLDivElement>) {
    const command = getCommand(event.currentTarget, event.target)

    if (command && isEnabled(event.currentTarget, command))
      syncTabStop(event.currentTarget, command)

    onFocus?.(event)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    navigateToolbar(event)
  }

  function handleKeyDownCapture(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDownCapture?.(event)

    if (
      event.target instanceof Element &&
      event.target.matches('[role="radio"]')
    )
      navigateToolbar(event)
  }

  return {
    setToolbar,
    handleClickCapture,
    handleFocus,
    handleKeyDown,
    handleKeyDownCapture,
  }
}

export function Toolbar({
  xstyle,
  className,
  "aria-orientation": ariaOrientation,
  orientation = ariaOrientation ?? "horizontal",
  onClickCapture,
  onFocus,
  onKeyDown,
  onKeyDownCapture,
  ref,
  ...props
}: StyleXComponentProps<
  ComponentProps<typeof ToolbarPrimitive.Root>,
  { orientation?: "horizontal" | "vertical" }
>) {
  const {
    setToolbar,
    handleClickCapture,
    handleFocus,
    handleKeyDown,
    handleKeyDownCapture,
  } = useToolbarHandlers({
    onClickCapture,
    onFocus,
    onKeyDown,
    onKeyDownCapture,
    ref,
  })

  return (
    <ToolbarPrimitive.Root
      role="toolbar"
      data-slot="toolbar"
      aria-orientation={orientation}
      {...mergeStylexProps(
        stylexProps(
          className,
          styles.root,
          orientation === "vertical" && styles.column,
          xstyle,
        ),
        props,
      )}
      ref={setToolbar}
      onClickCapture={handleClickCapture}
      onFocus={handleFocus}
      onKeyDown={handleKeyDown}
      onKeyDownCapture={handleKeyDownCapture}
    />
  )
}

export function ToolbarButton({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ToolbarPrimitive.Button>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ToolbarPrimitive.Button
      type="button"
      data-slot="toolbar-button"
      data-toolbar-command=""
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function ToolbarLink({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ToolbarPrimitive.Link>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ToolbarPrimitive.Link
      data-slot="toolbar-link"
      data-toolbar-command=""
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function ToolbarInput({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ToolbarPrimitive.Input>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ToolbarPrimitive.Input
      data-slot="toolbar-input"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function ToolbarGroup({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ToolbarPrimitive.Group>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ToolbarPrimitive.Group
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- Keep the div ref. This group has commands, not form fields.
      role="group"
      data-slot="toolbar-group"
      {...mergeStylexProps(stylexProps(className, styles.group, xstyle), props)}
    />
  )
}

export function ToolbarSeparator({
  xstyle: consumerXstyle,
  className,
  orientation = "vertical",
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ToolbarPrimitive.Separator>,
  { orientation?: "horizontal" | "vertical" }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      aria-orientation={orientation}
      data-orientation={orientation}
      {...mergeStylexProps(
        stylexProps(
          className,
          styles.separator,
          orientation === "horizontal" ? styles.horizontal : styles.vertical,
          xstyle,
        ),
        props,
      )}
    />
  )
}

export { ToolbarPrimitive }
