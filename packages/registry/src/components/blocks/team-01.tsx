"use client"

import type { ChangeEvent, FormEvent } from "react"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import {
  Field,
  FieldLabel,
} from "@registry/providers/base-ui/components/ui/field"
import { Form } from "@registry/providers/base-ui/components/ui/form"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Input } from "@registry/providers/base-ui/components/ui/input"
import * as stylex from "@stylexjs/stylex"
import { useId, useState } from "react"

const styles = stylex.create({
  card: { marginInline: "auto", maxInlineSize: "34rem" },
  action: { alignSelf: "start" },
})

export function Team01() {
  const inputId = useId()
  const [email, setEmail] = useState("")
  const [previewed, setPreviewed] = useState(false)

  const changeEmail = useEventCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setEmail(event.currentTarget.value)
      setPreviewed(false)
    },
  )

  const previewInvitation = useEventCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      setPreviewed(true)
    },
  )

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Heading>Invite a teammate</Heading>
          <Text>
            Use an example email address. This form does not send an invitation.
          </Text>
          <Form method="dialog" onSubmit={previewInvitation}>
            <Stack>
              <Field>
                <FieldLabel htmlFor={inputId}>Teammate email</FieldLabel>
                <Input
                  id={inputId}
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={changeEmail}
                  required
                />
              </Field>
              <Text>Invited role: Member</Text>
              <Button
                data-block-hover="control"
                type="submit"
                xstyle={styles.action}
              >
                Preview invitation
              </Button>
              <output>
                {previewed
                  ? `Member invitation for ${email}. No email was sent.`
                  : null}
              </output>
            </Stack>
          </Form>
        </Stack>
      </CardPanel>
    </Card>
  )
}
