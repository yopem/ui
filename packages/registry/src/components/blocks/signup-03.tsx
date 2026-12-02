"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import { AuthForm } from "./auth-form"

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
  return (
    <Stack xstyle={styles.page}>
      <Stack xstyle={styles.panel}>
        <Text>Acme Inc.</Text>
        <Card>
          <CardPanel>
            <Stack>
              <Heading>Create your account</Heading>
              <Text>Enter your account details below.</Text>
              <AuthForm mode="signup" onSubmit={onSubmit} />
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
