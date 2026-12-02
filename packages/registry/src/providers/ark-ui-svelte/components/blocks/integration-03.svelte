<script module lang="ts">
  import { clsx } from "clsx"
  import BlockSelect from "./block-select.svelte"
  import { Clipboard } from "@registry/providers/ark-ui-svelte/components/ui/clipboard/index"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Pre } from "@registry/providers/ark-ui-svelte/components/ui/pre/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Strong } from "@registry/providers/ark-ui-svelte/components/ui/strong/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Label } from "@registry/providers/ark-ui-svelte/components/ui/label/index"
  import { integrationStyles } from "./integration-shared"
  import "./integration-shared.css"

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

  const styles = {
    draft: "yp-block-integration-03-draft",
  }
</script>

<script lang="ts">
  const id = $props.id()

  let trigger = $state("request.approved")

  let destination = $state("task-board")

  const draft = $derived(JSON.stringify({ trigger, destination }, null, 2))

  const changeTrigger = (value: string) => {
    setTrigger(value)
  }

  const changeDestination = (value: string) => {
    setDestination(value)
  }

  function setTrigger(value: typeof trigger) {
    trigger = value
  }

  function setDestination(value: typeof destination) {
    destination = value
  }
</script>

<Stack class={integrationStyles.root}>
  <Stack class={integrationStyles.tight}>
    <Heading>Draft an event route</Heading><Text
      class={integrationStyles.muted}
    >
      Match an event to a destination. Copy the draft to review it with your
      team.
    </Text>
  </Stack><Grid class={integrationStyles.split}>
    <Stack class={integrationStyles.panel}>
      <Stack class={integrationStyles.tight}>
        <Label for={`${id}-event`}>Source event</Label><BlockSelect
          id={`${id}-event`}
          value={trigger}
          onValueChange={changeTrigger}
          options={triggerOptions}
        />
      </Stack><Stack class={integrationStyles.tight}>
        <Label for={`${id}-destination`}>Destination</Label><BlockSelect
          id={`${id}-destination`}
          value={destination}
          onValueChange={changeDestination}
          options={destinationOptions}
        />
      </Stack>
    </Stack><Stack
      class={clsx(integrationStyles.panel, integrationStyles.mutedPanel)}
    >
      <Text id={`${id}-draft`}><Strong>Route draft</Strong></Text><Pre
        aria-labelledby={`${id}-draft`}
        class={styles.draft}
      >
        {draft}
      </Pre><Clipboard
        data-block-hover="control"
        aria-label="Copy route draft"
        value={draft}
        class={integrationStyles.end}
      >
        Copy route draft
      </Clipboard><Text
        class={clsx(integrationStyles.small, integrationStyles.muted)}
      >
        The draft does not create a route or send an event.
      </Text>
    </Stack>
  </Grid>
</Stack>

<style>
  :global(.yp-block-integration-03-draft) {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
</style>
