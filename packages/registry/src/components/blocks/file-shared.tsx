import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

export const fileStyles = stylex.create({
  root: {
    marginInline: "auto",
    maxInlineSize: "62rem",
    overflowWrap: "anywhere",
    padding: `calc(${tokens["--spacing"]} * 4)`,
  },
  compact: { maxInlineSize: "34rem" },
  intro: { gap: tokens["--spacing"] },
  muted: { color: tokens["--muted-foreground"] },
  small: { fontSize: "0.875rem" },
  surface: {
    backgroundColor: tokens["--muted"],
    border: `1px solid ${tokens["--border"]}`,
    borderRadius: tokens["--radius"],
    padding: `calc(${tokens["--spacing"]} * 4)`,
    minInlineSize: 0,
  },
  split: {
    alignItems: "start",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 17rem), 1fr))",
    gap: `calc(${tokens["--spacing"]} * 4)`,
  },
})
