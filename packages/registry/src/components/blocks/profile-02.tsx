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
import { Textarea } from "@registry/providers/base-ui/components/ui/textarea"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  card: { maxInlineSize: "40rem", marginInline: "auto" },
  intro: { gap: tokens["--spacing"] },
  detail: { color: tokens["--muted-foreground"] },
  fields: {
    gap: `calc(${tokens["--spacing"]} * 4)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))",
  },
  action: { alignSelf: "start" },
})

export function Profile02({
  name = "Avery Morgan",
  email = "avery@example.com",
  bio = "I design tools that make everyday work easier.",
  onSubmit,
}: {
  name?: string
  email?: string
  bio?: string
  onSubmit?: (data: FormData) => void
} = {}) {
  const handleSubmit = useEventCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit?.(new FormData(event.currentTarget))
  })

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Stack xstyle={styles.intro}>
            <Heading>Edit profile</Heading>
            <Text xstyle={styles.detail}>
              Update your name, email, and bio.
            </Text>
          </Stack>
          <Form onSubmit={handleSubmit}>
            <Stack>
              <Grid xstyle={styles.fields}>
                <Field>
                  <FieldLabel>Full name</FieldLabel>
                  <Input
                    name="name"
                    defaultValue={name}
                    autoComplete="name"
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel>Email</FieldLabel>
                  <Input
                    name="email"
                    type="email"
                    defaultValue={email}
                    autoComplete="email"
                    required
                  />
                </Field>
              </Grid>
              <Field>
                <FieldLabel>Bio</FieldLabel>
                <Textarea name="bio" defaultValue={bio} rows={4} />
              </Field>
              <Button
                data-block-hover="control"
                type="submit"
                xstyle={styles.action}
              >
                Save changes
              </Button>
            </Stack>
          </Form>
        </Stack>
      </CardPanel>
    </Card>
  )
}
