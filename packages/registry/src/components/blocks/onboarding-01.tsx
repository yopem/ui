"use client"

import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Steps, StepsItem } from "@registry/components/ui/steps"
import { Text } from "@registry/components/ui/text"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  page: {
    backgroundColor: tokens["--secondary"],
    borderRadius: tokens["--radius"],
    gap: 1,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 17rem), 1fr))",
    marginInline: "auto",
    maxInlineSize: "58rem",
    overflow: "hidden",
    overflowWrap: "anywhere",
  },
  intro: {
    justifyContent: "center",
    padding: "clamp(1.25rem, 5vw, 3rem)",
  },
  plan: {
    backgroundColor: tokens["--card"],
    justifyContent: "center",
    padding: "clamp(1.25rem, 5vw, 3rem)",
  },
  action: { alignSelf: "start" },
})

export function Onboarding01({
  workspace = "Studio North",
  onContinue,
}: {
  workspace?: string
  onContinue?: () => void
} = {}) {
  return (
    <Grid xstyle={styles.page}>
      <Stack xstyle={styles.intro}>
        <Heading>Welcome to {workspace}</Heading>
        <Text>Set up a place for your team to work together.</Text>
        {onContinue && (
          <Button
            data-block-hover="control"
            type="button"
            onClick={onContinue}
            xstyle={styles.action}
          >
            Start setup
          </Button>
        )}
      </Stack>
      <Stack xstyle={styles.plan}>
        <Text>Setup plan</Text>
        <Steps>
          <StepsItem>Name your workspace</StepsItem>
          <StepsItem>Set your role</StepsItem>
          <StepsItem>Invite your team</StepsItem>
        </Steps>
      </Stack>
    </Grid>
  )
}
