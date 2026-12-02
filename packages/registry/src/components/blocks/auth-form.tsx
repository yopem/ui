"use client"

import type { FormEvent } from "react"

import { Stack } from "@registry/components/ui/stack"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import {
  Field,
  FieldLabel,
} from "@registry/providers/base-ui/components/ui/field"
import { Form } from "@registry/providers/base-ui/components/ui/form"
import { Input } from "@registry/providers/base-ui/components/ui/input"

type AuthFormProps = {
  onSubmit?: (data: FormData) => void
} & (
  | { mode: "login"; resetHref: string }
  | { mode: "signup"; showName?: boolean }
)

export function AuthForm(props: AuthFormProps) {
  const handleSubmit = useEventCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    props.onSubmit?.(new FormData(event.currentTarget))
  })

  const signup = props.mode === "signup"

  return (
    <Form onSubmit={handleSubmit}>
      <Stack>
        {signup && props.showName !== false && (
          <Field>
            <FieldLabel>Full name</FieldLabel>
            <Input name="name" type="text" autoComplete="name" required />
          </Field>
        )}
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input name="email" type="email" autoComplete="email" required />
        </Field>
        <Field>
          <FieldLabel>Password</FieldLabel>
          <Input
            name="password"
            type="password"
            autoComplete={signup ? "new-password" : "current-password"}
            required
            minLength={signup ? 8 : undefined}
          />
        </Field>
        {signup ? (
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
        ) : (
          <a data-block-hover="link" href={props.resetHref}>
            Forgot your password?
          </a>
        )}
        <Button data-block-hover="control" type="submit">
          {signup ? "Create account" : "Login"}
        </Button>
      </Stack>
    </Form>
  )
}
