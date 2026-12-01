import { Stack } from "@registry/components/ui/stack"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { PricingIntroProps, PricingOffer } from "./pricing-shared"

import {
  PricingActionLink,
  PricingAmount,
  PricingFrame,
  PricingIntro,
  starterPlan,
  teamPlan,
} from "./pricing-shared"

export interface PricingComparisonRow {
  feature: string
  values: readonly [string, string]
}

const defaultPlans = [starterPlan, teamPlan] as const

const defaultRows: readonly PricingComparisonRow[] = [
  { feature: "Workspaces", values: ["1", "5"] },
  { feature: "Projects", values: ["3", "Unlimited"] },
  { feature: "Support", values: ["Email", "Priority"] },
]

const styles = stylex.create({
  layout: { gap: `calc(${tokens["--spacing"]} * 8)` },
  table: {
    backgroundColor: tokens["--card"],
    borderCollapse: "collapse",
    color: tokens["--card-foreground"],
    inlineSize: "100%",
    tableLayout: "fixed",
  },
  cell: {
    borderBlockEnd: `1px solid ${tokens["--border"]}`,
    padding: `clamp(${tokens["--spacing"]}, 2vi, ${tokens["--spacing"]} * 4)`,
    textAlign: "start",
    verticalAlign: "middle",
  },
  header: {
    backgroundColor: tokens["--muted"],
    fontWeight: 600,
    verticalAlign: "top",
  },
  footer: { borderBlockEnd: 0 },
})

export function Pricing04({
  heading = "Compare plans",
  description = "Check what each plan includes before you choose.",
  plans = defaultPlans,
  rows = defaultRows,
}: PricingIntroProps & {
  plans?: readonly [PricingOffer, PricingOffer]
  rows?: readonly PricingComparisonRow[]
} = {}) {
  const [firstPlan, secondPlan] = plans

  return (
    <PricingFrame heading={heading}>
      <Stack xstyle={styles.layout}>
        <PricingIntro heading={heading} description={description} />
        <table aria-label={heading} {...stylex.props(styles.table)}>
          <thead>
            <tr>
              <th scope="col" {...stylex.props(styles.cell, styles.header)}>
                Feature
              </th>
              {plans.map((plan) => (
                <th
                  key={plan.name}
                  scope="col"
                  {...stylex.props(styles.cell, styles.header)}
                >
                  {plan.name}
                  <PricingAmount price={plan.price} period={plan.period} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ feature, values: [first, second] }) => (
              <tr key={feature}>
                <th scope="row" {...stylex.props(styles.cell)}>
                  {feature}
                </th>
                <td {...stylex.props(styles.cell)}>{first}</td>
                <td {...stylex.props(styles.cell)}>{second}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" {...stylex.props(styles.cell, styles.footer)}>
                Select a plan
              </th>
              <td {...stylex.props(styles.cell, styles.footer)}>
                <PricingActionLink action={firstPlan.action} />
              </td>
              <td {...stylex.props(styles.cell, styles.footer)}>
                <PricingActionLink action={secondPlan.action} primary />
              </td>
            </tr>
          </tfoot>
        </table>
      </Stack>
    </PricingFrame>
  )
}
