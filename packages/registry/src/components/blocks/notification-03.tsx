"use client"

import type { MouseEvent } from "react"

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
  card: { marginInline: "auto", maxInlineSize: "42rem" },
  muted: { color: tokens["--muted-foreground"] },
})

const options = ["Daily", "Weekly", "Off"] as const

const schedule = {
  Daily: "Every day at 9:00 UTC",
  Weekly: "Every Monday at 9:00 UTC",
  Off: "No digest scheduled",
}

export function Notification03() {
  const [frequency, setFrequency] = useState<(typeof options)[number]>(
    options[0],
  )

  const selectFrequency = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const option = options.find((item) => item === event.currentTarget.value)

      if (option !== undefined) setFrequency(option)
    },
  )

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Heading>Notification digest</Heading>
          <Text xstyle={styles.muted}>
            Choose how often to group example notifications into one message.
          </Text>
          <Fieldset aria-label="Digest frequency">
            <Wrap>
              {options.map((option) => (
                <Button
                  data-block-hover="control"
                  key={option}
                  size="sm"
                  type="button"
                  variant={frequency === option ? "default" : "outline"}
                  aria-pressed={frequency === option}
                  value={option}
                  onClick={selectFrequency}
                >
                  {option}
                </Button>
              ))}
            </Wrap>
          </Fieldset>
          <output>{schedule[frequency]}</output>
        </Stack>
      </CardPanel>
    </Card>
  )
}
