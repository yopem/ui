import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  root: {
    backgroundColor: tokens["--border"],
    borderWidth: 0,
    margin: 0,
    flexShrink: 0,
  },
  horizontal: { blockSize: 1, inlineSize: "100%" },
  vertical: { alignSelf: "stretch", inlineSize: 1 },
})

export function Separator({
  xstyle: consumerXstyle,
  className,
  orientation = "horizontal",
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ark.hr> & { orientation?: "horizontal" | "vertical" }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ark.hr
      aria-orientation={orientation}
      data-orientation={orientation}
      data-slot="separator"
      {...mergeStylexProps(
        stylexProps(
          className,
          styles.root,
          orientation === "horizontal" ? styles.horizontal : styles.vertical,
          xstyle,
        ),
        props,
      )}
    />
  )
}

export { ark as SeparatorPrimitive }
