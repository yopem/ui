import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { PricingIntroProps, PricingPlan } from "./pricing-shared"

import {
  PricingCard,
  PricingFrame,
  PricingIntro,
  scalePlan,
  starterPlan,
  teamPlan,
} from "./pricing-shared"

const styles = stylex.create({
  layout: { gap: `calc(${tokens["--spacing"]} * 8)` },
  plans: {
    gap: `calc(${tokens["--spacing"]} * 4)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))",
  },
})

const defaultPlans = [starterPlan, teamPlan, scalePlan] as const

export function Pricing03({
  heading = "Find your plan",
  description = "Start with one workspace or choose more room for your team.",
  plans = defaultPlans,
  featuredLabel = "Most popular",
}: PricingIntroProps & {
  plans?: readonly [PricingPlan, PricingPlan, PricingPlan]
  featuredLabel?: string
} = {}) {
  return (
    <PricingFrame heading={heading}>
      <Stack xstyle={styles.layout}>
        <PricingIntro heading={heading} description={description} centered />
        <Grid xstyle={styles.plans}>
          <PricingCard plan={plans[0]} />
          <PricingCard plan={plans[1]} badge={featuredLabel} primary />
          <PricingCard plan={plans[2]} />
        </Grid>
      </Stack>
    </PricingFrame>
  )
}
