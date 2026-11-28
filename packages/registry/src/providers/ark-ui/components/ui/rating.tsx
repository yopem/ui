"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { RatingGroup } from "@ark-ui/react/rating-group"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { StarIcon } from "lucide-react"

const styles = stylex.create({
  root: { display: "flex", gap: "0.125rem" },
  item: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: "transparent",
    borderStyle: "none",
    borderWidth: 0,
    borderRadius: tokens["--radius"],
    color: tokens["--muted-foreground"],
    cursor: { default: "pointer", "[data-disabled]": "not-allowed" },
    display: "inline-flex",
    justifyContent: "center",
    minBlockSize: "2.5rem",
    minInlineSize: "2.5rem",
    opacity: { default: 1, "[data-disabled]": 0.64 },
    outline: "none",
    padding: 0,
    ":focus-visible": {
      outlineColor: tokens["--ring"],
      outlineOffset: 2,
      outlineStyle: "solid",
      outlineWidth: 2,
    },
  },
  star: {
    blockSize: "1.25rem",
    fill: "none",
    inlineSize: "1.25rem",
    strokeWidth: 1.5,
  },
  starFilled: {
    color: tokens["--accent-solid"],
    fill: "currentColor",
  },
})

export type RatingProps = StyleXComponentProps<
  ComponentProps<typeof RatingGroup.Root>
>

export function Rating({
  xstyle,
  className,
  count = 5,
  asChild,
  children,
  "aria-label": ariaLabel,
  ...props
}: RatingProps) {
  return (
    <RatingGroup.Root
      asChild={asChild}
      aria-label={asChild ? ariaLabel : undefined}
      data-slot="rating"
      count={count}
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    >
      {asChild ? (
        children
      ) : (
        <>
          <RatingGroup.Control
            {...stylex.props(styles.root)}
            aria-label={ariaLabel ?? "Rating"}
          >
            <RatingGroup.Context>
              {(rating) =>
                rating.items.map((index) => (
                  <RatingGroup.Item
                    key={index}
                    index={index}
                    data-slot="rating-item"
                    {...stylex.props(styles.item)}
                  >
                    <RatingGroup.ItemContext>
                      {(item) => (
                        <StarIcon
                          aria-hidden
                          {...stylex.props(
                            styles.star,
                            (item.highlighted || item.checked) &&
                              styles.starFilled,
                          )}
                        />
                      )}
                    </RatingGroup.ItemContext>
                  </RatingGroup.Item>
                ))
              }
            </RatingGroup.Context>
          </RatingGroup.Control>
          <RatingGroup.HiddenInput />
        </>
      )}
    </RatingGroup.Root>
  )
}
