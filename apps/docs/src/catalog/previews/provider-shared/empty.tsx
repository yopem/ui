import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@registry/components/ui/empty"
import { Flex } from "@registry/components/ui/flex"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import * as stylex from "@stylexjs/stylex"
import { BookIcon, RouteIcon } from "lucide-react"

const styles = stylex.create({ flex: { gap: "calc(0.25rem * 2)" } })

export function Preview() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <RouteIcon {...stylex.props(previewStyles.icon)} />
        </EmptyMedia>
        <EmptyTitle>No field visits planned</EmptyTitle>
        <EmptyDescription>
          Reserve a visit to organize your next survey.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Flex xstyle={styles.flex}>
          <Button size="sm">Plan a visit</Button>
          <Button size="sm" variant="outline">
            <BookIcon {...stylex.props(previewStyles.icon2)} />
            View docs
          </Button>
        </Flex>
      </EmptyContent>
    </Empty>
  )
}

const previewStyles = stylex.create({
  icon: {
    blockSize: "1.125rem",
    inlineSize: "1.125rem",
    flexShrink: 0,
    pointerEvents: "none",
  },
  icon2: {
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    flexShrink: 0,
    pointerEvents: "none",
    opacity: 0.8,
    marginInline: "-0.125rem",
  },
})
