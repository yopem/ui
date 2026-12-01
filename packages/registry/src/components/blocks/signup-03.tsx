"use client"

import type { FormEvent } from "react"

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

const styles = stylex.create({
  page: {
    backgroundColor: tokens["--muted"],
    display: "grid",
    alignItems: "center",
    justifyItems: "center",
    padding: `calc(${tokens["--spacing"]} * 6)`,
    minBlockSize: "32rem",
  },
  panel: { inlineSize: "100%", maxInlineSize: "25rem" },
})

export function Signup03({
  loginHref = "#",
  termsHref = "#",
  privacyHref = "#",
  onSubmit,
}: {
  loginHref?: string
  termsHref?: string
  privacyHref?: string
  onSubmit?: (data: FormData) => void
} = {}) {
  const handleSubmit = useEventCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit?.(new FormData(event.currentTarget))
  })

  return (
    <Stack xstyle={styles.page}>
      <Stack xstyle={styles.panel}>
        <Text>Acme Inc.</Text>
        <Card>
          <CardPanel>
            <Stack>
              <Heading>Create your account</Heading>
              <Text>Enter your account details below.</Text>
              <Form onSubmit={handleSubmit}>
                <Stack>
                  <Field>
                    <FieldLabel>Full name</FieldLabel>
                    <Input
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Email</FieldLabel>
                    <Input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Password</FieldLabel>
                    <Input
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      required
                      minLength={8}
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Confirm password</FieldLabel>
                    <Input
                      name="confirmPassword"
                      type="password"
                      autoComplete="new-password"
                      required
                      minLength={8}
                    />
                  </Field>
                  <Button data-block-hover="control" type="submit">
                    Create account
                  </Button>
                </Stack>
              </Form>
              <a data-block-hover="link" href={loginHref}>
                Sign in
              </a>
            </Stack>
          </CardPanel>
        </Card>
        <Text>
          By continuing, you agree to our{" "}
          <a data-block-hover="link" href={termsHref}>
            Terms of Service
          </a>{" "}
          and{" "}
          <a data-block-hover="link" href={privacyHref}>
            Privacy Policy
          </a>
          .
        </Text>
      </Stack>
    </Stack>
  )
}
