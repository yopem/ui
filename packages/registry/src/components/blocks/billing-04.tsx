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
    alignItems: "start",
    gap: `calc(${tokens["--spacing"]} * 6)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 17rem), 1fr))",
    marginInline: "auto",
    maxInlineSize: "48rem",
  },
  action: { alignSelf: "start" },
})

export function Billing04() {
  const id = useId()
  const [saved, setSaved] = useState(false)

  const saveContact = useEventCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaved(true)
  })

  const clearSaved = useEventCallback(() => setSaved(false))

  return (
    <Grid xstyle={styles.layout}>
      <Stack>
        <Heading>Billing contact</Heading>
        <Text>
          Enter an example contact for invoices. This form does not send or
          store the details.
        </Text>
      </Stack>
      <Card>
        <CardPanel>
          <Form method="dialog" onSubmit={saveContact} onChange={clearSaved}>
            <Stack>
              <Field>
                <FieldLabel htmlFor={`${id}-company`}>Company name</FieldLabel>
                <Input
                  id={`${id}-company`}
                  name="organization"
                  defaultValue="Studio North"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor={`${id}-email`}>Billing email</FieldLabel>
                <Input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  defaultValue="billing@example.com"
                  required
                />
              </Field>
              <Button
                data-block-hover="control"
                type="submit"
                xstyle={styles.action}
              >
                Preview contact update
              </Button>
              <output>
                {saved ? "Contact update previewed. Nothing was sent." : null}
              </output>
            </Stack>
          </Form>
        </CardPanel>
      </Card>
    </Grid>
  )
}
