import { Flex } from "@registry/components/ui/flex"
import { Text } from "@registry/components/ui/text"
import { Box } from "@registry/providers/ark-ui/components/ui/box"
import { Heading } from "@registry/providers/ark-ui/components/ui/heading"
import { Separator } from "@registry/providers/ark-ui/components/ui/separator"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  box: { maxInlineSize: "calc(0.25rem * 72)" },
  flex: { flexDirection: "column", gap: "0.25rem" },
  h4: {
    fontSize: "0.875rem",
    lineHeight: "calc(1.25 / 0.875)",
    fontWeight: "500",
  },
  paragraph: {
    fontSize: "0.875rem",
    lineHeight: "calc(1.25 / 0.875)",
    color: "var(--muted-foreground)",
  },
  separator: { marginBlock: "calc(0.25rem * 4)" },
  flex2: {
    alignItems: "center",
    gap: "calc(0.25rem * 4)",
    fontSize: "0.875rem",
    lineHeight: "calc(1.25 / 0.875)",
  },
})

export function Preview() {
  return (
    <Box xstyle={styles.box}>
      <Flex xstyle={styles.flex}>
        <Heading asChild xstyle={styles.h4}>
          <h4>Willow Creek station</h4>
        </Heading>
        <Text xstyle={styles.paragraph}>
          Equipment loans and observation records for local field groups.
        </Text>
      </Flex>
      <Separator xstyle={styles.separator} />
      <Flex xstyle={styles.flex2}>
        <Box>Visits</Box>
        <Separator orientation="vertical" />
        <Box>Maps</Box>
        <Separator orientation="vertical" />
        <Box>Records</Box>
        <Separator orientation="vertical" />
        <Box>Notices</Box>
      </Flex>
    </Box>
  )
}
