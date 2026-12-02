"use client"

import { BlockSelect } from "@registry/components/blocks/block-select"
import { Clipboard } from "@registry/components/ui/clipboard"
import { Grid } from "@registry/components/ui/grid"
import { Pre } from "@registry/components/ui/pre"
import { Stack } from "@registry/components/ui/stack"
import { Strong } from "@registry/components/ui/strong"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Label } from "@registry/providers/base-ui/components/ui/label"
import * as stylex from "@stylexjs/stylex"
import { useId, useState } from "react"

import { integrationStyles } from "./integration-shared"

const triggerOptions = [
  { value: "request.approved", label: "Request approved" },
  { value: "release.published", label: "Release published" },
  { value: "invoice.ready", label: "Invoice ready" },
]

const destinationOptions = [
  { value: "task-board", label: "Task board" },
  { value: "team-channel", label: "Team channel" },
  { value: "shared-inbox", label: "Shared inbox" },
]

const styles = stylex.create({
  draft: { whiteSpace: "pre-wrap", overflowWrap: "anywhere" },
})

export function Integration03() {
  const id = useId()
  const [trigger, setTrigger] = useState("request.approved")
  const [destination, setDestination] = useState("task-board")
  const draft = JSON.stringify({ trigger, destination }, null, 2)

  const changeTrigger = useEventCallback((value: string) => {
    setTrigger(value)
  })

  const changeDestination = useEventCallback((value: string) => {
    setDestination(value)
  })

  return (
    <Stack xstyle={integrationStyles.root}>
      <Stack xstyle={integrationStyles.tight}>
        <Heading>Draft an event route</Heading>
        <Text xstyle={integrationStyles.muted}>
          Match an event to a destination. Copy the draft to review it with your
          team.
        </Text>
      </Stack>
      <Grid xstyle={integrationStyles.split}>
        <Stack xstyle={integrationStyles.panel}>
          <Stack xstyle={integrationStyles.tight}>
            <Label htmlFor={`${id}-event`}>Source event</Label>
            <BlockSelect
              id={`${id}-event`}
              value={trigger}
              onValueChange={changeTrigger}
              options={triggerOptions}
            />
          </Stack>
          <Stack xstyle={integrationStyles.tight}>
            <Label htmlFor={`${id}-destination`}>Destination</Label>
            <BlockSelect
              id={`${id}-destination`}
              value={destination}
              onValueChange={changeDestination}
              options={destinationOptions}
            />
          </Stack>
        </Stack>
        <Stack xstyle={[integrationStyles.panel, integrationStyles.mutedPanel]}>
          <Text id={`${id}-draft`}>
            <Strong>Route draft</Strong>
          </Text>
          <Pre aria-labelledby={`${id}-draft`} xstyle={styles.draft}>
            {draft}
          </Pre>
          <Clipboard
            data-block-hover="control"
            aria-label="Copy route draft"
            value={draft}
            xstyle={integrationStyles.end}
          >
            Copy route draft
          </Clipboard>
          <Text xstyle={[integrationStyles.small, integrationStyles.muted]}>
            The draft does not create a route or send an event.
          </Text>
        </Stack>
      </Grid>
    </Stack>
  )
}
