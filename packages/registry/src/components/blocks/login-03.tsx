"use client"

import type { FormEvent } from "react"

import { AppleIcon, GoogleIcon } from "@registry/components/icons/social"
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

export function Login03({
  signupHref = "#",
  termsHref = "#",
  privacyHref = "#",
  resetHref = "#",
  onSubmit,
  onProvider,
}: {
  signupHref?: string
  termsHref?: string
  privacyHref?: string
  resetHref?: string
  onSubmit?: (data: FormData) => void
  onProvider?: (provider: string) => void
} = {}) {
  const handleSubmit = useEventCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit?.(new FormData(event.currentTarget))
  })

  const handleAppleClick = useEventCallback(() => onProvider?.("Apple"))

  const handleGoogleClick = useEventCallback(() => onProvider?.("Google"))

  return (
    <Stack xstyle={styles.page}>
      <Stack xstyle={styles.panel}>
        <Text>Acme Inc.</Text>
        <Card>
          <CardPanel>
            <Stack>
              <Heading>Welcome back</Heading>
              <Text>Enter your account details below.</Text>
              <Button
                data-block-hover={onProvider ? "control" : undefined}
                type="button"
                variant="outline"
                onClick={handleAppleClick}
              >
                <AppleIcon />
                Continue with Apple
              </Button>
              <Button
                data-block-hover={onProvider ? "control" : undefined}
                type="button"
                variant="outline"
                onClick={handleGoogleClick}
              >
                <GoogleIcon />
                Continue with Google
              </Button>
              <Form onSubmit={handleSubmit}>
                <Stack>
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
                      autoComplete="current-password"
                      required
                    />
                  </Field>
                  <a data-block-hover="link" href={resetHref}>
                    Forgot your password?
                  </a>
                  <Button data-block-hover="control" type="submit">
                    Login
                  </Button>
                </Stack>
              </Form>
              <a data-block-hover="link" href={signupHref}>
                Sign up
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
