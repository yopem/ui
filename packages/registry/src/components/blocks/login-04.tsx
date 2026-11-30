"use client"

import {
  AppleIcon,
  FacebookIcon,
  GoogleIcon,
} from "@registry/components/icons/social"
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
      <Card xstyle={styles.card}>
        <CardPanel xstyle={styles.panel}>
          <Stack xstyle={styles.split}>
            <Stack xstyle={styles.form}>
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
              <Stack xstyle={styles.providers}>
                <Button
                  type="button"
                  variant="outline"
                  aria-label="Continue with Apple"
                  onClick={() => onProvider?.("Apple")}
                >
                  <AppleIcon />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  aria-label="Continue with Google"
                  onClick={() => onProvider?.("Google")}
                >
                  <GoogleIcon />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  aria-label="Continue with Facebook"
                  onClick={() => onProvider?.("Facebook")}
                >
                  <FacebookIcon />
                </Button>
              </Stack>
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
