import { Flex } from "@registry/components/ui/flex"
import { Text } from "@registry/components/ui/text"
import { Box } from "@registry/providers/ark-ui/components/ui/box"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import { Heading } from "@registry/providers/ark-ui/components/ui/heading"
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from "@registry/providers/ark-ui/components/ui/preview-card"
import * as stylex from "@stylexjs/stylex"
import { CornerUpLeftIcon, StarIcon } from "lucide-react"

const styles = stylex.create({
  flex: { flexDirection: "column", gap: "calc(0.25rem * 4)" },
  flex2: { flexDirection: "column", gap: "0.25rem" },
  h2: {
    fontSize: "0.875rem",
    lineHeight: "calc(1.25 / 0.875)",
    fontWeight: "400",
  },
  paragraph: {
    fontSize: "0.875rem",
    lineHeight: "calc(1.25 / 0.875)",
    color: "var(--muted-foreground)",
  },
  flex3: {
    alignItems: "center",
    gap: "calc(0.25rem * 4)",
    fontSize: "0.75rem",
    lineHeight: "calc(1 / 0.75)",
    color: "var(--muted-foreground)",
  },
  flex4: { alignItems: "center", gap: "0.25rem" },
  span: {
    inlineSize: "calc(0.25rem * 2)",
    blockSize: "calc(0.25rem * 2)",
    borderRadius: "calc(infinity * 1px)",
    backgroundColor: "var(--muted-foreground)",
  },
  flex5: { alignItems: "center", gap: "0.25rem" },
  flex6: { alignItems: "center", gap: "0.25rem" },
})

export function Preview() {
  return (
    <PreviewCard>
      <PreviewCardTrigger asChild>
        <Button variant="ghost">Willow Creek field notes</Button>
      </PreviewCardTrigger>
      <PreviewCardPopup>
        <Flex xstyle={styles.flex}>
          <Flex xstyle={styles.flex2}>
            <Heading asChild xstyle={styles.h2}>
              <h2>Willow Creek field notes</h2>
            </Heading>
            <Text xstyle={styles.paragraph}>
              A shared notebook of bird sightings, water samples, and trail
              observations from the station.
            </Text>
          </Flex>
          <Flex xstyle={styles.flex3}>
            <Flex xstyle={styles.flex4}>
              <Box asChild aria-hidden="true" xstyle={styles.span}>
                <span></span>
              </Box>
              <Box asChild>
                <span>Field archive</span>
              </Box>
            </Flex>
            <Flex xstyle={styles.flex5}>
              <StarIcon {...stylex.props(previewStyles.preview8)} />
              <Box asChild>
                <span>246</span>
              </Box>
            </Flex>
            <Flex xstyle={styles.flex6}>
              <CornerUpLeftIcon {...stylex.props(previewStyles.preview8)} />
              <Box asChild>
                <span>32</span>
              </Box>
            </Flex>
          </Flex>
        </Flex>
      </PreviewCardPopup>
    </PreviewCard>
  )
}

const previewStyles = stylex.create({
  preview8: {
    inlineSize: "calc(0.25rem * 3)",
    blockSize: "calc(0.25rem * 3)",
  },
})
