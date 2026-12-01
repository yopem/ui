import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { PricingIntroProps, PricingPlan } from "./pricing-shared"

import {
  PricingActionLink,
  PricingAmount,
  PricingFeatures,
  PricingFrame,
  PricingIntro,
  pricingStyles,
} from "./pricing-shared"

export const enterprisePlan = {
  name: "Enterprise",
  price: "Custom pricing",
  description: "Get a quote for your organization.",
  features: ["Single sign-on", "Audit logs", "Dedicated account manager"],
  action: { label: "Contact sales", href: "/contact?topic=enterprise" },
} satisfies PricingPlan

const styles = stylex.create({
  layout: {
    alignItems: "center",
    backgroundColor: tokens["--muted"],
    gap: `calc(${tokens["--spacing"]} * 8)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))",
  },
})

export function Pricing05({
  heading = "A plan for your organization",
  description = "Set access controls and get help with setup.",
  plan = enterprisePlan,
}: PricingIntroProps & { plan?: PricingPlan } = {}) {
  return (
    <PricingFrame heading={heading}>
      <Grid xstyle={[pricingStyles.panel, styles.layout]}>
        <Stack>
          <PricingIntro heading={heading} description={description} />
          <PricingFeatures features={plan.features} />
        </Stack>
        <Stack xstyle={pricingStyles.panel}>
          <h3 {...stylex.props(pricingStyles.name)}>{plan.name}</h3>
          <PricingAmount price={plan.price} period={plan.period} />
          <Text xstyle={pricingStyles.muted}>{plan.description}</Text>
          <PricingActionLink action={plan.action} primary />
        </Stack>
      </Grid>
    </PricingFrame>
  )
}
