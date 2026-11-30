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
  panel: { inlineSize: "100%", maxInlineSize: "25rem" },
})

export function Login03() {
  const id = useId()

  return (
    <Stack xstyle={styles.page}>
      <Stack xstyle={styles.panel}>
        <Text>Acme Inc.</Text>
        <Card>
          <CardPanel>
            <Stack>
              <Heading>Welcome back</Heading>
              <Text>Enter your account details below.</Text>
              <Button type="button" variant="outline">
                Continue with Apple
              </Button>
              <Button type="button" variant="outline">
                Continue with Google
              </Button>
              <Form onSubmit={(event) => event.preventDefault()}>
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
                  <a href="/forgot-password">Forgot your password?</a>
                  <Button type="submit">Login</Button>
                </Stack>
              </Form>
              <a href="/signup">Sign up</a>
            </Stack>
          </CardPanel>
        </Card>
        <Text>
          By continuing, you agree to our <a href="/terms">Terms of Service</a>{" "}
          and <a href="/privacy">Privacy Policy</a>.
        </Text>
      </Stack>
    </Stack>
  )
}
