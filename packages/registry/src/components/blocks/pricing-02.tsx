import { Grid } from "@registry/components/ui/grid"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { PricingIntroProps, PricingPlan } from "./pricing-shared"

import {
  PricingCard,
  PricingFrame,
  PricingIntro,
  starterPlan,
  teamPlan,
} from "./pricing-shared"

const styles = stylex.create({
  layout: {
    alignItems: "start",
    gap: `calc(${tokens["--spacing"]} * 8)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 15rem), 1fr))",
  },
  plans: {
    gap: `calc(${tokens["--spacing"]} * 4)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 13rem), 1fr))",
  },
})

const defaultPlans = [starterPlan, teamPlan] as const

export function Pricing02({
  heading = "For you or your team",
  description = "Choose a plan for solo work or shared projects.",
  plans = defaultPlans,
}: PricingIntroProps & { plans?: readonly [PricingPlan, PricingPlan] } = {}) {
  return (
    <PricingFrame heading={heading}>
      <Grid xstyle={styles.layout}>
        <PricingIntro heading={heading} description={description} />
        <Grid xstyle={styles.plans}>
          {plans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </Grid>
      </Grid>
    </PricingFrame>
  )
}
