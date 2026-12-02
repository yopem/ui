"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import { AuthLegal, AuthProviderGrid } from "./auth-extras"
import { AuthForm } from "./auth-form"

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
  return (
    <Stack xstyle={styles.page}>
      <Card xstyle={styles.card}>
        <CardPanel xstyle={styles.panel}>
          <Stack xstyle={styles.split}>
            <Stack xstyle={styles.form}>
              <Heading>Create your account</Heading>
              <Text>Enter your account details below.</Text>
              <AuthForm mode="signup" showName={false} onSubmit={onSubmit} />
              <AuthProviderGrid onProvider={onProvider} />
              <a data-block-hover="link" href={loginHref}>
                Sign in
              </a>
            </Stack>
            <Stack aria-hidden="true" xstyle={styles.cover} />
          </Stack>
        </CardPanel>
      </Card>
      <AuthLegal termsHref={termsHref} privacyHref={privacyHref} />
    </Stack>
  )
}
