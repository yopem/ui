"use client"

import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Steps, StepsItem } from "@registry/components/ui/steps"
import { Strong } from "@registry/components/ui/strong"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Checkbox } from "@registry/providers/base-ui/components/ui/checkbox"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId, useState } from "react"

import { integrationStyles } from "./integration-shared"

const checks = [
  {
    id: "owner",
    label: "Assign an owner",
    description: "Name the person who will review results and handle failures.",
  },
  {
    id: "access",
    label: "Review access",
    description:
      "List the permissions the integration needs. Remove permissions it does not need.",
  },
  {
    id: "cases",
    label: "Plan a test run",
    description:
      "Write one success case and one failure case for a test environment.",
  },
] as const

type CheckId = (typeof checks)[number]["id"]

const styles = stylex.create({
  sidebar: { alignSelf: "start" },
  step: { paddingBlockEnd: `calc(${tokens["--spacing"]} * 4)` },
  row: {
    alignItems: "start",
    gridTemplateColumns: "minmax(0, 1fr) auto",
    gap: `calc(${tokens["--spacing"]} * 4)`,
  },
})

/** @internal */
export function SetupCheckbox({
  checkId,
  labelId,
  checked,
  onChange,
}: {
  checkId: CheckId
  labelId: string
  checked: boolean
  onChange: (checkId: CheckId, checked: boolean) => void
}) {
  const changeCheck = useEventCallback(
    (detail: boolean | { checked: boolean | "indeterminate" }) => {
      onChange(
        checkId,
        detail === true || (detail !== false && detail.checked === true),
      )
    },
  )

  return (
    <Checkbox
      data-block-hover="control"
      aria-labelledby={labelId}
      checked={checked}
      onCheckedChange={changeCheck}
    />
  )
}

export function Integration05() {
  const id = useId()
  const [completed, setCompleted] = useState<CheckId[]>([])
  const nextCheck = checks.find((check) => !completed.includes(check.id))

  const updateCheck = useEventCallback((checkId: CheckId, checked: boolean) => {
    setCompleted((current) => {
      if (!checked) return current.filter((item) => item !== checkId)

      return current.includes(checkId) ? current : [...current, checkId]
    })
  })

  return (
    <Grid xstyle={[integrationStyles.root, integrationStyles.split]}>
      <Stack
        xstyle={[
          integrationStyles.panel,
          integrationStyles.mutedPanel,
          styles.sidebar,
        ]}
      >
        <Heading>Plan integration setup</Heading>
        <Text xstyle={integrationStyles.muted}>
          Mark the checks you completed. This list does not connect to an
          account.
        </Text>
        <output>
          <Strong>
            {completed.length} of {checks.length} checks complete.
          </Strong>
        </output>
      </Stack>
      <Steps aria-label="Setup checks">
        {checks.map((check) => {
          const checked = completed.includes(check.id)
          const labelId = `${id}-${check.id}`

          return (
            <StepsItem
              key={check.id}
              status={
                checked
                  ? "completed"
                  : check === nextCheck
                    ? "current"
                    : "upcoming"
              }
              xstyle={styles.step}
            >
              <Grid xstyle={styles.row}>
                <Stack xstyle={integrationStyles.tight}>
                  <Text id={labelId}>
                    <Strong>{check.label}</Strong>
                  </Text>
                  <Text
                    xstyle={[integrationStyles.small, integrationStyles.muted]}
                  >
                    {check.description}
                  </Text>
                </Stack>
                <SetupCheckbox
                  checkId={check.id}
                  labelId={labelId}
                  checked={checked}
                  onChange={updateCheck}
                />
              </Grid>
            </StepsItem>
          )
        })}
      </Steps>
    </Grid>
  )
}
