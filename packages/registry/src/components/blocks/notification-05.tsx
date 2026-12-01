"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { Fieldset } from "@registry/providers/base-ui/components/ui/fieldset"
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
    name: "Mentions",
    description: "Someone mentions you in a comment.",
    enabled: true,
  },
  {
    name: "Project changes",
    description: "A tracked project changes status.",
    enabled: true,
  },
  {
    name: "Product announcements",
    description: "A new feature is available.",
    enabled: false,
  },
]

export function Notification05() {
  return (
    <Stack xstyle={styles.card}>
      <Heading>Notification topics</Heading>
      <Text xstyle={styles.muted}>
        Choose the example events that send an alert.
      </Text>
      <Fieldset aria-label="Workspace topics" bordered>
        <Stack>
          {options.map(({ name, description, enabled }) => (
            <Wrap key={name} xstyle={styles.row}>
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
          ))}
        </Stack>
      </Fieldset>
    </Stack>
  )
}
