"use client"

import type { FormEvent } from "react"

import { Grid } from "@registry/components/ui/grid"
import { HStack } from "@registry/components/ui/hstack"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Form } from "@registry/providers/base-ui/components/ui/form"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import {
  Radio,
  RadioGroup,
} from "@registry/providers/base-ui/components/ui/radio-group"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId } from "react"

const styles = stylex.create({
  page: { maxInlineSize: "46rem", marginInline: "auto" },
  intro: { textAlign: "center", gap: tokens["--spacing"] },
  options: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 12rem), 1fr))",
    gap: `calc(${tokens["--spacing"]} * 3)`,
  },
  option: {
    alignItems: "start",
    backgroundColor: tokens["--card"],
    borderColor: {
      default: tokens["--border"],
      ":focus-within": tokens["--ring"],
    },
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
    padding: `calc(${tokens["--spacing"]} * 4)`,
  },
  label: { gap: tokens["--spacing"] },
  name: { fontWeight: 600 },
  detail: { color: tokens["--muted-foreground"], fontSize: "0.875rem" },
  actions: { justifyItems: "center" },
})

const roles = [
  {
    value: "owner",
    label: "Owner",
    detail: "Manage workspace settings and members.",
  },
  {
    value: "member",
    label: "Member",
    detail: "Create and edit work with your team.",
  },
  {
    value: "guest",
    label: "Guest",
    detail: "Review work that others share with you.",
  },
] as const

type Role = (typeof roles)[number]["value"]

export function Onboarding04({
  initialRole = "member",
  onSubmit,
}: {
  initialRole?: Role
  onSubmit?: (data: FormData) => void
} = {}) {
  const headingId = useId()

  const handleSubmit = useEventCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit?.(new FormData(event.currentTarget))
  })

  return (
    <Stack xstyle={styles.page}>
      <Stack xstyle={styles.intro}>
        <Heading id={headingId}>Choose your role</Heading>
        <Text xstyle={styles.detail}>
          Select how you plan to use this workspace.
        </Text>
      </Stack>
      <Form onSubmit={handleSubmit}>
        <Stack>
          <RadioGroup
            aria-labelledby={headingId}
            name="role"
            defaultValue={initialRole}
            xstyle={styles.options}
          >
            {roles.map(({ value, label, detail }) => (
              <HStack key={value} xstyle={styles.option}>
                <Radio aria-label={label} value={value} />
                <Stack xstyle={styles.label}>
                  <Text aria-hidden="true" xstyle={styles.name}>
                    {label}
                  </Text>
                  <Text xstyle={styles.detail}>{detail}</Text>
                </Stack>
              </HStack>
            ))}
          </RadioGroup>
          <Grid xstyle={styles.actions}>
            <Button data-block-hover="control" type="submit">
              Continue
            </Button>
          </Grid>
        </Stack>
      </Form>
    </Stack>
  )
}
