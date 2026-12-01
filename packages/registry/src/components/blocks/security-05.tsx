"use client"

import type { MouseEvent } from "react"

import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId, useState } from "react"

const styles = stylex.create({
  itemTitle: { fontWeight: 600 },
  layout: { marginInline: "auto", maxInlineSize: "48rem" },
  methods: {
    alignItems: "start",
    gap: `calc(${tokens["--spacing"]} * 4)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))",
  },
  action: { alignSelf: "start" },
})

const methods = [
  {
    id: "passkey",
    name: "Passkey",
    summary: "Use the screen lock on your device.",
    details:
      "A passkey can be available on other devices through your password manager.",
  },
  {
    id: "app",
    name: "Authenticator app",
    summary: "Use a one-time code from your app.",
    details:
      "An authenticator app can show codes offline. Keep access to your app when you replace a device.",
  },
]

export function Security05() {
  const id = useId()
  const [expanded, setExpanded] = useState<string | null>(null)

  const toggleMethod = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const methodId = event.currentTarget.value
      setExpanded((current) => (current === methodId ? null : methodId))
    },
  )

  return (
    <Stack xstyle={styles.layout}>
      <Heading>Verification methods</Heading>
      <Text>
        Compare two ways to verify a sign-in. This guide does not enroll a
        device.
      </Text>
      <Grid xstyle={styles.methods}>
        {methods.map((method) => (
          <Card key={method.id}>
            <CardPanel>
              <Stack>
                <Text xstyle={styles.itemTitle}>{method.name}</Text>
                <Text>{method.summary}</Text>
                <Button
                  data-block-hover="control"
                  aria-expanded={expanded === method.id}
                  aria-controls={`${id}-${method.id}`}
                  aria-label={`${expanded === method.id ? "Hide" : "Show"} details for ${method.name}`}
                  variant="outline"
                  xstyle={styles.action}
                  value={method.id}
                  onClick={toggleMethod}
                >
                  {expanded === method.id ? "Hide details" : "Show details"}
                </Button>
                <Text id={`${id}-${method.id}`} hidden={expanded !== method.id}>
                  {method.details}
                </Text>
              </Stack>
            </CardPanel>
          </Card>
        ))}
      </Grid>
    </Stack>
  )
}
