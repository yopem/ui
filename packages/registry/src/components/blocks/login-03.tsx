"use client"

import { AppleIcon, GoogleIcon } from "@registry/components/icons/social"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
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
              <AuthForm
                mode="login"
                resetHref={resetHref}
                onSubmit={onSubmit}
              />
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
