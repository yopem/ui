"use client"

import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Strong } from "@registry/components/ui/strong"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Switch } from "@registry/providers/base-ui/components/ui/switch"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId, useState } from "react"

import { integrationStyles } from "./integration-shared"

const options = [
  {
    key: "failures",
    label: "Failed runs",
    description: "Include a notice when a run needs attention.",
  },
  {
    key: "recovery",
    label: "Recovered runs",
    description: "Include a notice when a retry succeeds.",
  },
  {
    key: "digest",
    label: "Weekly summary",
    description: "Include a count of runs at the end of each week.",
  },
] as const

type Preferences = Record<(typeof options)[number]["key"], boolean>

const styles = stylex.create({
  row: {
    alignItems: "center",
    gridTemplateColumns: "minmax(0, 1fr) auto",
    gap: `calc(${tokens["--spacing"]} * 4)`,
    paddingBlock: `calc(${tokens["--spacing"]} * 3)`,
    borderBlockEnd: {
      default: `1px solid ${tokens["--border"]}`,
      ":last-child": "none",
    },
  },
})

/** @internal */
export function PreferenceRow({
  option,
  labelId,
  checked,
  onChange,
}: {
  option: (typeof options)[number]
  labelId: string
  checked: boolean
  onChange: (key: keyof Preferences, checked: boolean) => void
}) {
  const changePreference = useEventCallback(
    (detail: boolean | { checked: boolean }) => {
      onChange(
        option.key,
        detail === true || (detail !== false && detail.checked),
      )
    },
  )

  return (
    <Grid xstyle={styles.row}>
      <Stack xstyle={integrationStyles.tight}>
        <Text id={labelId}>
          <Strong>{option.label}</Strong>
        </Text>
        <Text xstyle={[integrationStyles.muted, integrationStyles.small]}>
          {option.description}
        </Text>
      </Stack>
      <Switch
        data-block-hover="control"
        aria-labelledby={labelId}
        checked={checked}
        onCheckedChange={changePreference}
      />
    </Grid>
  )
}

export function Integration02({
  onPreferencesChange,
}: { onPreferencesChange?: (preferences: Preferences) => void } = {}) {
  const id = useId()

  const [preferences, setPreferences] = useState<Preferences>({
    failures: true,
    recovery: false,
    digest: false,
  })

  const updatePreference = useEventCallback(
    (key: keyof Preferences, checked: boolean) => {
      const next = { ...preferences, [key]: checked }
      setPreferences(next)
      onPreferencesChange?.(next)
    },
  )

  return (
    <Stack xstyle={[integrationStyles.root, integrationStyles.narrow]}>
      <Stack xstyle={integrationStyles.tight}>
        <Heading>Set notification preferences</Heading>
        <Text xstyle={integrationStyles.muted}>
          Choose what to include in a notification plan. This block sends no
          notices.
        </Text>
      </Stack>
      <Stack xstyle={[integrationStyles.panel, integrationStyles.tight]}>
        {options.map((option) => (
          <PreferenceRow
            key={option.key}
            option={option}
            labelId={`${id}-${option.key}`}
            checked={preferences[option.key]}
            onChange={updatePreference}
          />
        ))}
      </Stack>
      <output
        {...stylex.props(integrationStyles.muted, integrationStyles.small)}
      >
        {Object.values(preferences).filter(Boolean).length} of {options.length}{" "}
        options selected.
      </output>
    </Stack>
  )
}
