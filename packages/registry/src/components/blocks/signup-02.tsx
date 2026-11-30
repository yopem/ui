"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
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
import { useId } from "react"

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

export function Signup02({
  loginHref = "#",
  onSubmit,
  onProvider,
}: {
  loginHref?: string
  onSubmit?: (data: FormData) => void
  onProvider?: (provider: string) => void
} = {}) {
  const id = useId()

  return (
    <Stack xstyle={styles.page}>
      <Stack xstyle={styles.split}>
        <Stack>
          <Text>Acme Inc.</Text>
          <Stack>
            <Heading>Create your account</Heading>
            <Text>Enter your account details below.</Text>
            <Form
              onSubmit={(event) => {
                event.preventDefault()
                onSubmit?.(new FormData(event.currentTarget))
              }}
            >
              <Stack>
                <Field>
                  <FieldLabel htmlFor={id + "-name"}>Full name</FieldLabel>
                  <Input
                    id={id + "-name"}
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                  />
                </Field>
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
                    autoComplete="new-password"
                    required
                    minLength={8}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor={id + "-confirmPassword"}>
                    Confirm password
                  </FieldLabel>
                  <Input
                    id={id + "-confirmPassword"}
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                  />
                </Field>
                <Button type="submit">Create account</Button>
              </Stack>
            </Form>
            <Button
              type="button"
              variant="outline"
              onClick={() => onProvider?.("GitHub")}
            >
              <svg
                aria-hidden="true"
                focusable="false"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 .3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.48-1.34-5.48-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.6-2.81 5.62-5.49 5.92.43.38.82 1.12.82 2.25v3.27c0 .32.22.7.83.58A12 12 0 0 0 12 .3Z" />
              </svg>
              Continue with GitHub
            </Button>
            <a href={loginHref}>Sign in</a>
          </Stack>
        </Stack>
        <Stack aria-hidden="true" xstyle={styles.cover} />
      </Stack>
    </Stack>
  )
}
