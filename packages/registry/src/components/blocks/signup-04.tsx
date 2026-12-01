"use client"

import type { FormEvent } from "react"

import {
  AppleIcon,
  FacebookIcon,
  GoogleIcon,
} from "@registry/components/icons/social"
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
    alignContent: "center",
    alignItems: "center",
    justifyItems: "center",
    padding: `calc(${tokens["--spacing"]} * 6)`,
    minBlockSize: "32rem",
  },
  card: { inlineSize: "100%", maxInlineSize: "56rem", overflow: "hidden" },
  panel: { padding: 0 },
  form: {
    padding: { default: "1.25rem", "@media (min-width: 48rem)": "2rem" },
  },
  providers: {
    display: "grid",
    gridTemplateColumns: "repeat(3,minmax(0,1fr))",
    gap: "0.75rem",
  },
  split: {
    display: "grid",
    inlineSize: "100%",
    maxInlineSize: "60rem",
    alignItems: "stretch",
    gap: 0,
    gridTemplateColumns: {
      default: "1fr",
      "@media (min-width: 48rem)": "1fr 1fr",
    },
  },
  cover: {
    display: { default: "none", "@media (min-width: 48rem)": "block" },
    minBlockSize: "32rem",
    backgroundColor: tokens["--secondary"],
  },
})

export function Signup04({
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

  const handleFacebookClick = useEventCallback(() => onProvider?.("Facebook"))

  return (
    <Stack xstyle={styles.page}>
      <Card xstyle={styles.card}>
        <CardPanel xstyle={styles.panel}>
          <Stack xstyle={styles.split}>
            <Stack xstyle={styles.form}>
              <Heading>Create your account</Heading>
              <Text>Enter your account details below.</Text>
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
              <Stack xstyle={styles.providers}>
                <Button
                  data-block-hover={onProvider ? "control" : undefined}
                  type="button"
                  variant="outline"
                  aria-label="Continue with Apple"
                  onClick={handleAppleClick}
                >
                  <AppleIcon />
                </Button>
                <Button
                  data-block-hover={onProvider ? "control" : undefined}
                  type="button"
                  variant="outline"
                  aria-label="Continue with Google"
                  onClick={handleGoogleClick}
                >
                  <GoogleIcon />
                </Button>
                <Button
                  data-block-hover={onProvider ? "control" : undefined}
                  type="button"
                  variant="outline"
                  aria-label="Continue with Facebook"
                  onClick={handleFacebookClick}
                >
                  <FacebookIcon />
                </Button>
              </Stack>
              <a data-block-hover="link" href={loginHref}>
                Sign in
              </a>
            </Stack>
            <Stack aria-hidden="true" xstyle={styles.cover} />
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
  )
}
