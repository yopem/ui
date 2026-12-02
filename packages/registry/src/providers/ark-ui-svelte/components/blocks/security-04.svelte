<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Checkbox } from "@registry/providers/ark-ui-svelte/components/ui/checkbox/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"

  const steps = [
    {
      id: "email",
      title: "Check the recovery email",
      description: "Make sure you can open the recovery inbox.",
    },
    {
      id: "codes",
      title: "Locate saved recovery codes",
      description: "Check where your codes are stored. Do not enter them here.",
    },
    {
      id: "device",
      title: "Check the backup device",
      description: "Make sure the backup device is available.",
    },
  ]

  const styles = {
    cluster: "yp-block-security-04-cluster",
    itemTitle: "yp-block-security-04-item-title",
    card: "yp-block-security-04-card",
    task: "yp-block-security-04-task",
  }
</script>

<script lang="ts">
  const id = $props.id()
</script>

<Card class={styles.card}>
  <CardPanel>
    <Stack>
      <Heading>Recovery checklist</Heading><Text>
        Mark each item after you check it. This list does not verify or change
        your account.
      </Text>{#each steps as { id: stepId, title, description } (stepId)}
        <Grid class={styles.task}>
          <Checkbox
            data-block-hover="control"
            aria-labelledby={`${id}-${stepId}`}
          /><Stack class={styles.cluster}>
            <Text id={`${id}-${stepId}`} class={styles.itemTitle}>
              {title}
            </Text><Text>{description}</Text>
          </Stack>
        </Grid>
      {/each}
    </Stack>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-security-04-cluster) {
    gap: var(--spacing);
  }

  :global(.yp-block-security-04-item-title) {
    font-weight: 600;
  }

  :global(.yp-block-security-04-card) {
    margin-inline: auto;
    max-inline-size: 36rem;
  }

  :global(.yp-block-security-04-task) {
    align-items: start;
    background-color: var(--muted);
    border-radius: var(--radius-sm);
    gap: calc(var(--spacing) * 3);
    grid-template-columns: auto minmax(0, 1fr);
    padding: calc(var(--spacing) * 4);
  }
</style>
