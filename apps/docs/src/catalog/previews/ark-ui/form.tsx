"use client"

import type { FormEvent } from "react"

import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import {
  Field,
  FieldError,
  FieldLabel,
} from "@registry/providers/ark-ui/components/ui/field"
import { Form } from "@registry/providers/ark-ui/components/ui/form"
import { Input } from "@registry/providers/ark-ui/components/ui/input"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  form: {
    display: "flex",
    inlineSize: "100%",
    maxInlineSize: "calc(0.25rem * 64)",
    flexDirection: "column",
    gap: "calc(0.25rem * 4)",
  },
})

export function Preview() {
  const [loading, setLoading] = useState(false)

  const onSubmit = useEventCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const email = formData.get("email") ?? ""
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setLoading(false)
    alert(
      `Email: ${email instanceof File ? Object.prototype.toString.call(email) : email}`,
    )
  })

  return (
    <Form xstyle={styles.form} onSubmit={onSubmit}>
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input
          name="email"
          placeholder="nora@example.com"
          required
          type="email"
        />
        <FieldError>Enter an email address for reservation updates.</FieldError>
      </Field>
      <Button loading={loading} type="submit">
        Submit
      </Button>
    </Form>
  )
}
