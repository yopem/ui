"use client"

import type { FormEvent } from "react"

import { Grid } from "@registry/components/ui/grid"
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
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { Building2Icon } from "lucide-react"

const styles = stylex.create({
  page: {
    alignItems: "center",
    gap: `calc(${tokens["--spacing"]} * 8)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))",
    marginInline: "auto",
    maxInlineSize: "52rem",
    padding: "clamp(1rem, 4vw, 2rem)",
  },
  icon: { color: tokens["--info-foreground"] },
  detail: { color: tokens["--muted-foreground"] },
})

export function Onboarding03({
  workspaceName = "",
  website = "",
  onSubmit,
}: {
  workspaceName?: string
  website?: string
  onSubmit?: (data: FormData) => void
} = {}) {
  const handleSubmit = useEventCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit?.(new FormData(event.currentTarget))
  })

  return (
    <Grid xstyle={styles.page}>
      <Stack>
        <Building2Icon
          aria-hidden="true"
          size={32}
          {...stylex.props(styles.icon)}
        />
        <Heading>Set up your workspace</Heading>
        <Text xstyle={styles.detail}>Use a name your team will recognize.</Text>
      </Stack>
      <Card>
        <CardPanel>
          <Form onSubmit={handleSubmit}>
            <Stack>
              <Field>
                <FieldLabel>Workspace name</FieldLabel>
                <Input
                  name="workspaceName"
                  defaultValue={workspaceName}
                  autoComplete="organization"
                  required
                />
              </Field>
              <Field>
                <FieldLabel>Website (optional)</FieldLabel>
                <Input
                  name="website"
                  type="url"
                  defaultValue={website}
                  autoComplete="url"
                  placeholder="https://example.com"
                />
              </Field>
              <Button data-block-hover="control" type="submit">
                Continue
              </Button>
            </Stack>
          </Form>
        </CardPanel>
      </Card>
    </Grid>
  )
}
