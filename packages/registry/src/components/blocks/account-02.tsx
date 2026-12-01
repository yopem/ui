"use client"

import type { FormEvent } from "react"

import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import {
  Field,
  FieldLabel,
} from "@registry/providers/base-ui/components/ui/field"
import { Form } from "@registry/providers/base-ui/components/ui/form"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Input } from "@registry/providers/base-ui/components/ui/input"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId, useState } from "react"

const styles = stylex.create({
  layout: {
    marginInline: "auto",
    maxInlineSize: "52rem",
    alignItems: "start",
    gap: `calc(${tokens["--spacing"]} * 6)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 17rem), 1fr))",
  },
  muted: { color: tokens["--muted-foreground"] },
  action: { alignSelf: "start" },
})

export function Account02() {
  const id = useId()
  const [saved, setSaved] = useState(false)

  const saveSettings = useEventCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaved(true)
  })

  const clearSaved = useEventCallback(() => setSaved(false))

  return (
    <Grid xstyle={styles.layout}>
      <Stack>
        <Heading>Contact details</Heading>
        <Text xstyle={styles.muted}>
          Change where an example account receives messages.
        </Text>
      </Stack>
      <Card>
        <CardPanel>
          <Form method="dialog" onSubmit={saveSettings} onChange={clearSaved}>
            <Stack>
              <Field>
                <FieldLabel htmlFor={`${id}-email`}>Contact email</FieldLabel>
                <Input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  defaultValue="avery@example.com"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor={`${id}-phone`}>Contact phone</FieldLabel>
                <Input
                  id={`${id}-phone`}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Optional"
                />
              </Field>
              <Button
                data-block-hover="control"
                type="submit"
                xstyle={styles.action}
              >
                Save preview
              </Button>
              <output>
                {saved ? "Preview saved. No account data changed." : null}
              </output>
            </Stack>
          </Form>
        </CardPanel>
      </Card>
    </Grid>
  )
}
