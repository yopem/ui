"use client"

import type { FormEvent } from "react"

import { AppleIcon, GoogleIcon } from "@registry/components/icons/social"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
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
    backgroundColor: tokens["--background"],
    display: "grid",
    alignItems: "center",
    justifyItems: "center",
    padding: `calc(${tokens["--spacing"]} * 6)`,
    minBlockSize: "32rem",
  },
  panel: { inlineSize: "100%", maxInlineSize: "25rem" },
})

export function Signup05({
  loginHref = "#",
  termsHref = "#",
  privacyHref = "#",
  onSubmit,
  onProvider,
}: {
  loginHref?: string
  termsHref?: string
  privacyHref?: string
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
        <Stack>
          <Heading>Welcome to Acme Inc.</Heading>
          <Text>Enter your email to continue.</Text>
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
              <Button type="submit">Create account</Button>
            </Stack>
          </Form>
          <Button type="button" variant="outline" onClick={handleAppleClick}>
            <AppleIcon />
            Continue with Apple
          </Button>
          <Button type="button" variant="outline" onClick={handleGoogleClick}>
            <GoogleIcon />
            Continue with Google
          </Button>
          <a href={loginHref}>Sign in</a>
        </Stack>
        <Text>
          By continuing, you agree to our{" "}
          <a href={termsHref}>Terms of Service</a> and{" "}
          <a href={privacyHref}>Privacy Policy</a>.
        </Text>
      </Stack>
    </Stack>
  )
}
