"use client"

import type { MouseEvent } from "react"

import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Fieldset } from "@registry/providers/base-ui/components/ui/fieldset"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  layout: { marginInline: "auto", maxInlineSize: "48rem" },
  plans: {
    gap: `calc(${tokens["--spacing"]} * 4)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 17rem), 1fr))",
  },
  name: { fontWeight: 600 },
  price: { fontSize: "1.75rem", fontVariantNumeric: "tabular-nums" },
  action: { alignSelf: "start" },
})

const periods = ["Monthly", "Yearly"] as const

type BillingPeriod = (typeof periods)[number]

const plans = [
  {
    name: "Studio",
    monthly: 12,
    yearly: 120,
    description: "For one workspace with up to five seats.",
  },
  {
    name: "Agency",
    monthly: 32,
    yearly: 320,
    description: "For up to five workspaces with 20 seats.",
  },
]

export function Billing01() {
  const [period, setPeriod] = useState<BillingPeriod>("Monthly")

  const [selection, setSelection] = useState<{
    plan: string
    period: BillingPeriod
  } | null>(null)

  const selectPeriod = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const option = periods.find((item) => item === event.currentTarget.value)

      if (option !== undefined) setPeriod(option)
    },
  )

  const selectPlan = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      setSelection({ plan: event.currentTarget.value, period })
    },
  )

  return (
    <Stack xstyle={styles.layout}>
      <Heading>Compare plans</Heading>
      <Text>
        Choose an example plan. This preview does not start a subscription.
      </Text>
      <Fieldset aria-label="Billing period">
        <Wrap>
          {periods.map((option) => (
            <Button
              data-block-hover="control"
              key={option}
              size="sm"
              variant={period === option ? "default" : "outline"}
              aria-pressed={option === period}
              value={option}
              onClick={selectPeriod}
            >
              {option}
            </Button>
          ))}
        </Wrap>
      </Fieldset>
      <Grid xstyle={styles.plans}>
        {plans.map(({ name, monthly, yearly, description }) => (
          <Card key={name}>
            <CardPanel>
              <Stack>
                <Text xstyle={styles.name}>{name}</Text>
                <Text xstyle={styles.price}>
                  {period === "Monthly"
                    ? `$${monthly} / month`
                    : `$${yearly} / year`}
                </Text>
                <Text>{description}</Text>
                <Button
                  data-block-hover="control"
                  variant="outline"
                  xstyle={styles.action}
                  aria-pressed={
                    selection?.plan === name && selection.period === period
                  }
                  value={name}
                  onClick={selectPlan}
                >
                  Select {name}
                </Button>
              </Stack>
            </CardPanel>
          </Card>
        ))}
      </Grid>
      <output>
        {selection
          ? `Selected ${selection.plan}, ${selection.period.toLowerCase()} billing, for this preview.`
          : null}
      </output>
    </Stack>
  )
}
