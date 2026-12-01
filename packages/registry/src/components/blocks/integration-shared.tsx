import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

export const integrationStyles = stylex.create({
  root: {
    marginInline: "auto",
    maxInlineSize: "62rem",
    overflowWrap: "anywhere",
    padding: `calc(${tokens["--spacing"]} * 4)`,
  },
  narrow: { maxInlineSize: "43rem" },
  tight: { gap: tokens["--spacing"] },
  muted: { color: tokens["--muted-foreground"] },
  small: { fontSize: "0.875rem" },
  panel: {
    backgroundColor: tokens["--card"],
    border: `1px solid ${tokens["--card-border"]}`,
    borderRadius: tokens["--radius"],
    padding: `calc(${tokens["--spacing"]} * 4)`,
    minInlineSize: 0,
  },
  mutedPanel: { backgroundColor: tokens["--muted"] },
  split: {
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 17rem), 1fr))",
    gap: `calc(${tokens["--spacing"]} * 4)`,
  },
  end: { alignSelf: "start" },
})
