"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Switch } from "@registry/providers/base-ui/components/ui/switch"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  card: { marginInline: "auto", maxInlineSize: "42rem" },
  muted: { color: tokens["--muted-foreground"] },
  row: { justifyContent: "space-between", alignItems: "center" },
  compact: { gap: tokens["--spacing"] },
})

const options = [
  {
    name: "Email notifications",
    description: "Send a copy to your inbox.",
    enabled: true,
  },
  {
    name: "Browser notifications",
    description: "Show alerts while the browser is open.",
    enabled: false,
  },
  {
    name: "In-app notifications",
    description: "Show alerts in the workspace inbox.",
    enabled: true,
  },
]

/** @internal */
export function DeliveryChannel({
  name,
  description,
  enabled,
}: (typeof options)[number]) {
  return (
    <Wrap xstyle={styles.row}>
      <Stack xstyle={styles.compact}>
        <Text>{name}</Text>
        <Text xstyle={styles.muted}>{description}</Text>
      </Stack>
      <Switch
        data-block-hover="control"
        aria-label={name}
        defaultChecked={enabled}
      />
    </Wrap>
  )
}

export function Notification01() {
  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Heading>Delivery channels</Heading>
          <Text xstyle={styles.muted}>
            Choose where this preview shows notifications.
          </Text>
          <Stack>
            {options.map((option) => (
              <DeliveryChannel key={option.name} {...option} />
            ))}
          </Stack>
        </Stack>
      </CardPanel>
    </Card>
  )
}
