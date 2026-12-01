"use client"

import type { FormEvent } from "react"

import { Center } from "@registry/components/ui/center"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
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
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { MailPlusIcon } from "lucide-react"

const styles = stylex.create({
  card: { maxInlineSize: "32rem", marginInline: "auto" },
  intro: {
    alignItems: "start",
    backgroundColor: tokens["--muted"],
    borderRadius: tokens["--radius"],
    padding: `calc(${tokens["--spacing"]} * 5)`,
  },
  icon: {
    backgroundColor: tokens["--secondary"],
    blockSize: "3rem",
    borderRadius: tokens["--radius-sm"],
    color: tokens["--foreground"],
    inlineSize: "3rem",
  },
  detail: { color: tokens["--muted-foreground"] },
  actions: { justifyContent: "space-between", alignItems: "center" },
})

export function Onboarding05({
  onSubmit,
  onSkip,
}: {
  onSubmit?: (data: FormData) => void
  onSkip?: () => void
} = {}) {
  const handleSubmit = useEventCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit?.(new FormData(event.currentTarget))
  })

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Stack xstyle={styles.intro}>
            <Center xstyle={styles.icon}>
              <MailPlusIcon aria-hidden="true" size={24} />
            </Center>
            <Heading>Invite a teammate</Heading>
            <Text xstyle={styles.detail}>
              Send an email invitation to your workspace.
            </Text>
          </Stack>
          <Form onSubmit={handleSubmit}>
            <Stack>
              <Field>
                <FieldLabel>Teammate’s email</FieldLabel>
                <Input
                  name="email"
                  type="email"
                  autoComplete="off"
                  placeholder="name@example.com"
                  required
                />
              </Field>
              <Wrap xstyle={styles.actions}>
                <Button data-block-hover="control" type="submit">
                  Send invitation
                </Button>
                {onSkip && (
                  <Button
                    data-block-hover="control"
                    type="button"
                    variant="ghost"
                    onClick={onSkip}
                  >
                    Skip for now
                  </Button>
                )}
              </Wrap>
            </Stack>
          </Form>
        </Stack>
      </CardPanel>
    </Card>
  )
}
