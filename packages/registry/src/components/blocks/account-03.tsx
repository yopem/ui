"use client"

import type { FormEvent } from "react"

import { NativeSelect } from "@registry/components/ui/native-select"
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
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId, useState } from "react"

const styles = stylex.create({
  card: { marginInline: "auto", maxInlineSize: "42rem" },
  muted: { color: tokens["--muted-foreground"] },
  action: { alignSelf: "start" },
})

export function Account03() {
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
          <Heading>Language and region</Heading>
          <Text xstyle={styles.muted}>
            Choose how an example account displays dates and times.
          </Text>
          <Form method="dialog" onSubmit={saveSettings} onChange={clearSaved}>
            <Stack>
              <Field>
                <FieldLabel htmlFor={`${id}-language`}>Language</FieldLabel>
                <NativeSelect
                  id={`${id}-language`}
                  name="language"
                  defaultValue="en"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                </NativeSelect>
              </Field>
              <Field>
                <FieldLabel htmlFor={`${id}-time-zone`}>Time zone</FieldLabel>
                <NativeSelect
                  id={`${id}-time-zone`}
                  name="time-zone"
                  defaultValue="America/Los_Angeles"
                >
                  <option value="America/Los_Angeles">Los Angeles</option>
                  <option value="Europe/Paris">Paris</option>
                  <option value="UTC">UTC</option>
                </NativeSelect>
              </Field>
              <Button type="submit" xstyle={styles.action}>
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
