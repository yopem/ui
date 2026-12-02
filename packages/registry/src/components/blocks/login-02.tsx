"use client"

import { GitHubIcon } from "@registry/components/icons/social"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import { AuthForm } from "./auth-form"

const styles = stylex.create({
  page: {
    backgroundColor: tokens["--background"],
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

export function Login02({
  signupHref = "#",
  resetHref = "#",
  onSubmit,
  onProvider,
}: {
  signupHref?: string
  resetHref?: string
  onSubmit?: (data: FormData) => void
  onProvider?: (provider: string) => void
} = {}) {
  const handleGitHubClick = useEventCallback(() => onProvider?.("GitHub"))

  return (
    <Stack xstyle={styles.page}>
      <Stack xstyle={styles.split}>
        <Stack>
          <Text>Acme Inc.</Text>
          <Stack>
            <Heading>Login to your account</Heading>
            <Text>Enter your account details below.</Text>
            <AuthForm mode="login" resetHref={resetHref} onSubmit={onSubmit} />
            <Button
              data-block-hover={onProvider ? "control" : undefined}
              type="button"
              variant="outline"
              onClick={handleGitHubClick}
            >
              <GitHubIcon />
              Continue with GitHub
            </Button>
            <a data-block-hover="link" href={signupHref}>
              Sign up
            </a>
          </Stack>
        </Stack>
        <Stack aria-hidden="true" xstyle={styles.cover} />
      </Stack>
    </Stack>
  )
}
