import { Stack } from "@registry/components/ui/stack"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { PricingIntroProps, PricingPlan } from "./pricing-shared"

import {
  PricingCard,
  PricingFrame,
  PricingIntro,
  starterPlan,
} from "./pricing-shared"

const styles = stylex.create({
  layout: {
    gap: `calc(${tokens["--spacing"]} * 8)`,
    marginInline: "auto",
    maxInlineSize: "28rem",
  },
})

export function Pricing01({
  heading = "One plan to get started",
  description = "Get the tools you need for your first project.",
  plan = starterPlan,
}: PricingIntroProps & { plan?: PricingPlan } = {}) {
  return (
    <PricingFrame heading={heading}>
      <Stack xstyle={styles.layout}>
        <PricingIntro heading={heading} description={description} centered />
        <PricingCard plan={plan} primary />
      </Stack>
    </PricingFrame>
  )
}
