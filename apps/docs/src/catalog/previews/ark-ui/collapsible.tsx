import { Box } from "@registry/providers/ark-ui/components/ui/box"
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@registry/providers/ark-ui/components/ui/collapsible"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { ChevronDownIcon } from "lucide-react"

const styles = stylex.create({
  collapsibleTrigger: {
    display: "inline-flex",
    alignItems: "center",
    gap: "calc(0.25rem * 2)",
    fontSize: "0.875rem",
    lineHeight: "calc(1.25 / 0.875)",
    fontWeight: 500,
  },
  ul: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
    paddingBlock: "calc(0.25rem * 2)",
    fontSize: "0.875rem",
    lineHeight: "calc(1.25 / 0.875)",
    color: "var(--muted-foreground)",
  },
  li: {
    borderRadius: "calc(var(--radius) - 4px)",
    backgroundColor: "var(--muted)",
    paddingInline: "calc(0.25rem * 2)",
    paddingBlock: "0.25rem",
    fontFamily: tokens["--font-mono"],
  },
  li2: {
    borderRadius: "calc(var(--radius) - 4px)",
    backgroundColor: "var(--muted)",
    paddingInline: "calc(0.25rem * 2)",
    paddingBlock: "0.25rem",
    fontFamily: tokens["--font-mono"],
  },
  li3: {
    borderRadius: "calc(var(--radius) - 4px)",
    backgroundColor: "var(--muted)",
    paddingInline: "calc(0.25rem * 2)",
    paddingBlock: "0.25rem",
    fontFamily: tokens["--font-mono"],
  },
})

export function Preview() {
  return (
    <Collapsible>
      <CollapsibleTrigger xstyle={styles.collapsibleTrigger}>
        Show equipment codes
        <ChevronDownIcon
          {...stylex.props(previewStyles.preview1, previewStyles.chevron)}
        />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <Box asChild xstyle={styles.ul}>
          <ul>
            <Box asChild xstyle={styles.li}>
              <li>KIT-BIRD-014</li>
            </Box>
            <Box asChild xstyle={styles.li2}>
              <li>KIT-AUDIO-028</li>
            </Box>
            <Box asChild xstyle={styles.li3}>
              <li>KIT-MAP-006</li>
            </Box>
          </ul>
        </Box>
      </CollapsiblePanel>
    </Collapsible>
  )
}

const previewStyles = stylex.create({
  preview1: {
    inlineSize: "calc(0.25rem * 4)",
    blockSize: "calc(0.25rem * 4)",
  },
  chevron: {
    transform: {
      default: "rotate(0deg)",
      [stylex.when.ancestor("[data-panel-open]")]: "rotate(180deg)",
    },
    transition: "transform 150ms",
  },
})
