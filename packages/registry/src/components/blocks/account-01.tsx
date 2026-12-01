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
  card: { marginInline: "auto", maxInlineSize: "42rem" },
  muted: { color: tokens["--muted-foreground"] },
  action: { alignSelf: "start" },
  fields: {
    gap: `calc(${tokens["--spacing"]} * 4)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 12rem), 1fr))",
  },
})

export function Account01() {
  const id = useId()
  const [saved, setSaved] = useState(false)

  const saveSettings = useEventCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaved(true)
  })

  const clearSaved = useEventCallback(() => setSaved(false))

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Heading>Profile details</Heading>
          <Text xstyle={styles.muted}>
            Change the name and role in an example profile.
          </Text>
          <Form method="dialog" onSubmit={saveSettings} onChange={clearSaved}>
            <Stack>
              <Grid xstyle={styles.fields}>
                <Field>
                  <FieldLabel htmlFor={`${id}-display-name`}>
                    Display name
                  </FieldLabel>
                  <Input
                    id={`${id}-display-name`}
                    name="display-name"
                    autoComplete="name"
                    defaultValue="Avery Morgan"
                    required
                    maxLength={80}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor={`${id}-job-title`}>Job title</FieldLabel>
                  <Input
                    id={`${id}-job-title`}
                    name="job-title"
                    autoComplete="organization-title"
                    defaultValue="Design lead"
                    maxLength={80}
                  />
                </Field>
              </Grid>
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
        </Stack>
      </CardPanel>
    </Card>
  )
}
