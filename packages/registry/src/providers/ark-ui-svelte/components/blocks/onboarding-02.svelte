<script module lang="ts">
  import { HStack } from "@registry/providers/ark-ui-svelte/components/ui/hstack/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Checkbox } from "@registry/providers/ark-ui-svelte/components/ui/checkbox/index"
  import { CheckboxGroup } from "@registry/providers/ark-ui-svelte/components/ui/checkbox-group/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"

  const tasks = ["Name your workspace", "Set your role", "Invite a teammate"]

  const styles = {
    card: "yp-block-onboarding-02-card",
    header: "yp-block-onboarding-02-header",
    detail: "yp-block-onboarding-02-detail",
    tasks: "yp-block-onboarding-02-tasks",
    row: "yp-block-onboarding-02-row",
  }
</script>

<script lang="ts">
  const headingId = $props.id()

  let completed = $state<string[]>([])

  function setCompleted(value: typeof completed) {
    completed = value
  }
</script>

<Card class={styles.card}>
  <CardPanel>
    <Stack>
      <Stack class={styles.header}>
        <Heading id={headingId}>Setup checklist</Heading><output
          class={styles.detail}
        >
          {completed.length} of {tasks.length} complete
        </output>
      </Stack><CheckboxGroup
        aria-labelledby={headingId}
        value={completed}
        onValueChange={setCompleted}
        class={styles.tasks}
      >
        {#each tasks as task (task)}
          <HStack class={styles.row}>
            <Checkbox
              data-block-hover="control"
              aria-label={task}
              value={task}
            /><Text aria-hidden="true">{task}</Text>
          </HStack>
        {/each}
      </CheckboxGroup>
    </Stack>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-onboarding-02-card) {
    max-inline-size: 32rem;
    margin-inline: auto;
  }

  :global(.yp-block-onboarding-02-header) {
    gap: var(--spacing);
  }

  :global(.yp-block-onboarding-02-detail) {
    color: var(--muted-foreground);
  }

  :global(.yp-block-onboarding-02-tasks) {
    align-items: stretch;
    gap: 0;
  }

  :global(.yp-block-onboarding-02-row) {
    border-block-start-color: var(--border);
    border-block-start-style: solid;
    border-block-start-width: 1px;
    min-block-size: 3rem;
  }
</style>
