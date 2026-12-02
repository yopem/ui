"use client"

import { BlockSelect } from "@registry/components/blocks/block-select"
import { Stack } from "@registry/components/ui/stack"
import { Strong } from "@registry/components/ui/strong"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Label } from "@registry/providers/base-ui/components/ui/label"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId, useState } from "react"

import { integrationStyles } from "./integration-shared"

interface ActivityRun {
  id: string
  operation: string
  outcome: "Completed" | "Needs attention"
  details: string
}

const examples: readonly ActivityRun[] = [
  {
    id: "release-38",
    operation: "Release notice",
    outcome: "Completed",
    details: "The run had one destination: the release channel.",
  },
  {
    id: "task-21",
    operation: "Task creation",
    outcome: "Needs attention",
    details:
      "The task board rejected an unknown project key. Check the project mapping.",
  },
  {
    id: "calendar-17",
    operation: "Calendar update",
    outcome: "Completed",
    details: "The run included two milestone records.",
  },
]

const outcomeOptions = [
  { value: "", label: "All outcomes" },
  { value: "Completed", label: "Completed" },
  { value: "Needs attention", label: "Needs attention" },
]

const styles = stylex.create({
  filter: { maxInlineSize: "16rem" },
  summary: {
    alignContent: "center",
    cursor: "pointer",
    minBlockSize: "2.75rem",
    outline: {
      default: null,
      ":focus-visible": `2px solid ${tokens["--ring"]}`,
    },
    outlineOffset: 2,
  },
  details: { paddingBlockStart: tokens["--spacing"] },
})

export function Integration04({
  runs = examples,
}: { runs?: readonly ActivityRun[] } = {}) {
  const filterId = useId()
  const [filter, setFilter] = useState("")
  const visible = filter ? runs.filter((run) => run.outcome === filter) : runs

  const changeFilter = useEventCallback((value: string) => {
    setFilter(value)
  })

  return (
    <Stack xstyle={[integrationStyles.root, integrationStyles.narrow]}>
      <Stack xstyle={integrationStyles.tight}>
        <Heading>Review integration activity</Heading>
        <Text xstyle={integrationStyles.muted}>
          {runs === examples
            ? "Inspect sample runs. This view does not start or retry a run."
            : "Filter the activity and open a run to read its details."}
        </Text>
      </Stack>
      <Stack xstyle={[integrationStyles.tight, styles.filter]}>
        <Label htmlFor={filterId}>Run outcome</Label>
        <BlockSelect
          id={filterId}
          value={filter}
          onValueChange={changeFilter}
          options={outcomeOptions}
        />
      </Stack>
      <output
        {...stylex.props(integrationStyles.small, integrationStyles.muted)}
      >
        {visible.length === 0
          ? "No runs match this filter."
          : `${visible.length} ${visible.length === 1 ? "run" : "runs"} shown.`}
      </output>
      <Stack xstyle={integrationStyles.tight}>
        {visible.map((run) => (
          <details key={run.id} {...stylex.props(integrationStyles.panel)}>
            <summary
              data-block-hover="control"
              {...stylex.props(styles.summary)}
            >
              <Strong>{run.operation}</Strong> — {run.outcome}
            </summary>
            <Text xstyle={[integrationStyles.muted, styles.details]}>
              {run.details}
            </Text>
          </details>
        ))}
      </Stack>
    </Stack>
  )
}
