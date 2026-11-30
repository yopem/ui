"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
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
import { useId } from "react"

const styles = stylex.create({
  page: {
    backgroundColor: tokens["--muted"],
    display: "grid",
    alignItems: "center",
    justifyItems: "center",
    padding: `calc(${tokens["--spacing"]} * 6)`,
    minBlockSize: "32rem",
  },
  split: {
    display: "grid",
    inlineSize: "100%",
    maxInlineSize: "60rem",
    alignItems: "center",
    gap: `calc(${tokens["--spacing"]} * 6)`,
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

export function Login04({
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
  const id = useId()

  return (
    <Stack xstyle={styles.page}>
      <Card>
        <CardPanel>
          <Stack xstyle={styles.split}>
            <Stack>
              <Heading>Welcome back</Heading>
              <Text>Enter your account details below.</Text>
              <Form
                onSubmit={(event) => {
                  event.preventDefault()
                  onSubmit?.(new FormData(event.currentTarget))
                }}
              >
                <Stack>
                  <Field>
                    <FieldLabel htmlFor={id + "-email"}>Email</FieldLabel>
                    <Input
                      id={id + "-email"}
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor={id + "-password"}>Password</FieldLabel>
                    <Input
                      id={id + "-password"}
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                    />
                  </Field>
                  <a href={resetHref}>Forgot your password?</a>
                  <Button type="submit">Login</Button>
                </Stack>
              </Form>
              <Button
                type="button"
                variant="outline"
                onClick={() => onProvider?.("Apple")}
              >
                Continue with Apple
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => onProvider?.("Google")}
              >
                Continue with Google
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => onProvider?.("Meta")}
              >
                Continue with Meta
              </Button>
              <a href={signupHref}>Sign up</a>
            </Stack>
            <Stack aria-hidden="true" xstyle={styles.cover} />
          </Stack>
        </CardPanel>
      </Card>
      <Text>
        By continuing, you agree to our <a href={termsHref}>Terms of Service</a>{" "}
        and <a href={privacyHref}>Privacy Policy</a>.
      </Text>
    </Stack>
  )
}
