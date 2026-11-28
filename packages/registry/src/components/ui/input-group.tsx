"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
// oxlint-disable jsx-a11y/prefer-tag-over-role -- input-group uses div+role=group intentionally; fieldset semantics not appropriate
import type { ComponentProps, MouseEvent } from "react"

import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import {
  Input,
  type InputProps,
} from "@registry/providers/base-ui/components/ui/input"
import {
  Textarea,
  type TextareaProps,
} from "@registry/providers/base-ui/components/ui/textarea"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  root: {
    alignItems: "center",
    backgroundClip: "padding-box",
    backgroundColor: tokens["--control-background"],
    borderColor: {
      default: tokens["--input"],
      ":has(input:focus-visible, textarea:focus-visible)": tokens["--ring"],
      ':has( input[aria-invalid="true"], textarea[aria-invalid="true"] )':
        "color-mix( in oklab, var(--destructive, currentColor) 36%, transparent )",
      ':has(input[aria-invalid="true"], textarea[aria-invalid="true"]):has(input:focus-visible, textarea:focus-visible)':
        "color-mix(in oklab, var(--destructive, currentColor) 36%, transparent)",
    },
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: tokens["--shadow-sm"],
      ":has(input:focus-visible, textarea:focus-visible)":
        "0 0 0 3px color-mix(in oklab, var(--ring, currentColor) 24%, transparent)",
      ":has(input:disabled, textarea:disabled)": "none",
    },
    color: tokens["--foreground"],
    display: "inline-flex",
    fontSize: {
      default: "1rem",
      "@media (min-width: 640px)": "0.875rem",
    },
    inlineSize: "100%",

    position: "relative",
    transitionProperty: "box-shadow",
    opacity: {
      default: null,
      ":has(input:disabled, textarea:disabled)": 0.64,
    },
    flexDirection: {
      default: null,
      ':has( [data-align="block-start"], [data-align="block-end"] )': "column",
    },
    lineHeight: {
      default: null,
      ':is([data-slot="group"] *)': "1.5rem",
      "@media (min-width: 640px)": {
        default: null,
        ':is([data-slot="group"] *)': "1.25rem",
      },
    },
  },
  borderless: {
    borderWidth: 0,
  },
  addon: {
    alignItems: "center",
    blockSize: "auto",
    cursor: "text",
    display: "flex",
    gap: "0.5rem",
    justifyContent: "center",
    userSelect: "none",
    marginInlineEnd: {
      default: null,
      ':is([data-slot="group"] [data-slot="input-group"] > [data-align="inline-end"]:has(> button))':
        "-0.5rem",
    },
  },
  blockEnd: {
    inlineSize: "100%",
    justifyContent: "start",
    order: 1,
    paddingBlockEnd: "calc(0.75rem - 1px)",
    paddingInline: "calc(0.75rem - 1px)",
  },
  blockStart: {
    inlineSize: "100%",
    justifyContent: "start",
    order: -1,
    paddingBlockStart: "calc(0.75rem - 1px)",
    paddingInline: "calc(0.75rem - 1px)",
  },
  inlineEnd: {
    order: 1,
    paddingInlineEnd: "calc(0.75rem - 1px)",
  },
  inlineStart: {
    order: -1,
    paddingInlineStart: "calc(0.75rem - 1px)",
  },
  text: {
    alignItems: "center",
    color: tokens["--muted-foreground"],
    display: "flex",
    gap: "0.5rem",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  textarea: {
    minBlockSize: "7.5rem",
    resize: "none",
  },
  control: {
    display: "contents",
  },
})

const alignStyles = {
  "block-end": styles.blockEnd,
  "block-start": styles.blockStart,
  "inline-end": styles.inlineEnd,
  "inline-start": styles.inlineStart,
} as const

export function InputGroup({
  xstyle: consumerXstyle,
  className,
  bordered = true,
  ...restProps
}: StyleXComponentProps<ComponentProps<"div">, { bordered?: boolean }>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <div
      data-slot="input-group"
      role="group"
      {...mergeStylexProps(
        stylexProps(
          className,
          styles.root,
          !bordered && styles.borderless,
          xstyle,
        ),
        props,
      )}
    />
  )
}

function focusControl(event: MouseEvent<HTMLDivElement>) {
  if (
    event.target instanceof Element &&
    event.target.closest(
      "button, a, input, select, textarea, [role='button'], [role='combobox'], [role='listbox'], [data-slot='select-trigger']",
    )
  )
    return

  event.preventDefault()
  const parent = event.currentTarget.parentElement

  const input = parent?.querySelector<HTMLInputElement | HTMLTextAreaElement>(
    "input, textarea",
  )

  if (input && !parent?.querySelector("input:focus, textarea:focus"))
    input.focus()
}

export function InputGroupAddon({
  xstyle: consumerXstyle,
  className,
  align = "inline-start",
  ...restProps
}: StyleXComponentProps<
  ComponentProps<"div">,
  {
    align?: keyof typeof alignStyles
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <div
      data-align={align}
      data-slot="input-group-addon"
      role="presentation"
      onMouseDown={focusControl}
      {...mergeStylexProps(
        stylexProps(className, styles.addon, alignStyles[align], xstyle),
        props,
      )}
    />
  )
}

export function InputGroupText({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<"span">>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <span
      data-slot="input-group-text"
      {...mergeStylexProps(stylexProps(className, styles.text, xstyle), props)}
    />
  )
}

export function InputGroupInput({
  xstyle: consumerXstyle,
  controlXstyle,
  className,
  ...restProps
}: StyleXComponentProps<InputProps>) {
  const props = restProps
  const xstyle = consumerXstyle

  const [control, setControl] = useState(() => ({
    xstyle: controlXstyle,
    styles: [styles.control, controlXstyle],
  }))

  if (control.xstyle !== controlXstyle) {
    setControl({
      xstyle: controlXstyle,
      styles: [styles.control, controlXstyle],
    })
  }

  return (
    <Input
      className={className}
      controlXstyle={control.styles}
      xstyle={xstyle}
      unstyled
      {...props}
    />
  )
}

export function InputGroupTextarea({
  xstyle: consumerXstyle,
  controlXstyle,
  className,
  ...restProps
}: StyleXComponentProps<TextareaProps>) {
  const props = restProps
  const xstyle = consumerXstyle

  const [control, setControl] = useState(() => ({
    xstyle: controlXstyle,
    styles: [styles.control, controlXstyle],
  }))

  if (control.xstyle !== controlXstyle) {
    setControl({
      xstyle: controlXstyle,
      styles: [styles.control, controlXstyle],
    })
  }

  return (
    <Textarea
      className={className}
      controlXstyle={control.styles}
      xstyle={[styles.textarea, xstyle]}
      unstyled
      {...props}
    />
  )
}
