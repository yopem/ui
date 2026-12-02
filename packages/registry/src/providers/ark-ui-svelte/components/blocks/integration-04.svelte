<script module lang="ts">
  import { clsx } from "clsx"
  import BlockSelect from "./block-select.svelte"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Strong } from "@registry/providers/ark-ui-svelte/components/ui/strong/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Label } from "@registry/providers/ark-ui-svelte/components/ui/label/index"
  import { integrationStyles } from "./integration-shared"
  import "./integration-shared.css"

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

  const styles = {
    filter: "yp-block-integration-04-filter",
    summary: "yp-block-integration-04-summary",
    details: "yp-block-integration-04-details",
  }
</script>

<script lang="ts">
  let { runs = examples }: { runs?: readonly ActivityRun[] } = $props()

  const filterId = $props.id()

  let filter = $state("")

  const visible = $derived(
    filter ? runs.filter((run) => run.outcome === filter) : runs,
  )

  const changeFilter = (value: string) => {
    setFilter(value)
  }

  function setFilter(value: typeof filter) {
    filter = value
  }
</script>

<Stack class={clsx(integrationStyles.root, integrationStyles.narrow)}>
  <Stack class={integrationStyles.tight}>
    <Heading>Review integration activity</Heading><Text
      class={integrationStyles.muted}
    >
      {#if runs === examples}{"Inspect sample runs. This view does not start or retry a run."}{:else}{"Filter the activity and open a run to read its details."}{/if}
    </Text>
  </Stack><Stack class={clsx(integrationStyles.tight, styles.filter)}>
    <Label for={filterId}>Run outcome</Label><BlockSelect
      id={filterId}
      value={filter}
      onValueChange={changeFilter}
      options={outcomeOptions}
    />
  </Stack><output
    class={clsx(integrationStyles.small, integrationStyles.muted)}
  >
    {#if visible.length === 0}{"No runs match this filter."}{:else}{`${visible.length} ${visible.length === 1 ? "run" : "runs"} shown.`}{/if}
  </output><Stack class={integrationStyles.tight}>
    {#each visible as run (run.id)}
      <details class={integrationStyles.panel}>
        <summary data-block-hover="control" class={styles.summary}>
          <Strong>{run.operation}</Strong>— {run.outcome}
        </summary><Text class={clsx(integrationStyles.muted, styles.details)}>
          {run.details}
        </Text>
      </details>
    {/each}
  </Stack>
</Stack>

<style>
  :global(.yp-block-integration-04-filter) {
    max-inline-size: 16rem;
  }

  :global(.yp-block-integration-04-summary) {
    align-content: center;
    cursor: pointer;
    min-block-size: 2.75rem;
    outline-offset: 2px;
  }

  :global(.yp-block-integration-04-summary):focus-visible {
    outline: 2px solid var(--ring);
  }

  :global(.yp-block-integration-04-details) {
    padding-block-start: var(--spacing);
  }
</style>
