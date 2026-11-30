"use client"

import { GoogleIcon } from "@registry/components/icons/social"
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
    backgroundColor: tokens["--background"],
    display: "grid",
    alignItems: "center",
    justifyItems: "center",
    padding: `calc(${tokens["--spacing"]} * 6)`,
    minBlockSize: "32rem",
  },
  panel: { inlineSize: "100%", maxInlineSize: "25rem" },
})

export function Login01({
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
  const id = useId()

  return (
    <Stack xstyle={styles.page}>
      <Stack xstyle={styles.panel}>
        <Card>
          <CardPanel>
            <Stack>
              <Heading>Login to your account</Heading>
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
                onClick={() => onProvider?.("Google")}
              >
                <GoogleIcon />
                Continue with Google
              </Button>
              <a href={signupHref}>Sign up</a>
            </Stack>
          </CardPanel>
        </Card>
      </Stack>
    </Stack>
  )
}
