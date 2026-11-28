import { Flex } from "@registry/components/ui/flex"
import { Box } from "@registry/providers/ark-ui/components/ui/box"
import { Heading } from "@registry/providers/ark-ui/components/ui/heading"
import { ScrollArea } from "@registry/providers/ark-ui/components/ui/scroll-area"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  scrollArea: {
    blockSize: "calc(0.25rem * 64)",
    backgroundColor: tokens["--card"],
    borderColor: tokens["--card-border"],
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: "1px",
  },
  box: {
    paddingInline: "calc(0.25rem * 4)",
    paddingBlock: "calc(0.25rem * 2)",
  },
  h4: {
    marginBlockEnd: "calc(0.25rem * 2)",
    fontSize: "0.875rem",
    lineHeight: "calc(1.25 / 0.875)",
    fontWeight: "500",
  },
  flex: { flexDirection: "column", gap: "0.25rem" },
  box2: { fontSize: "0.875rem", lineHeight: "calc(1.25 / 0.875)" },
})

const tags = Array.from({ length: 50 }, (_, i) => `Observation WC-${i + 101}`)

export function Preview() {
  return (
    <ScrollArea xstyle={styles.scrollArea}>
      <Box xstyle={styles.box}>
        <Heading asChild xstyle={styles.h4}>
          <h4>Field records</h4>
        </Heading>
        <Flex xstyle={styles.flex}>
          {tags.map((tag) => (
            <Box xstyle={styles.box2} key={tag}>
              {tag}
            </Box>
          ))}
        </Flex>
      </Box>
    </ScrollArea>
  )
}
