<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Wrap } from "@registry/providers/ark-ui-svelte/components/ui/wrap/index"
  import { Fieldset } from "@registry/providers/ark-ui-svelte/components/ui/fieldset/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Switch } from "@registry/providers/ark-ui-svelte/components/ui/switch/index"

  const options = [
    {
      name: "Mentions",
      description: "Someone mentions you in a comment.",
      enabled: true,
    },
    {
      name: "Project changes",
      description: "A tracked project changes status.",
      enabled: true,
    },
    {
      name: "Product announcements",
      description: "A new feature is available.",
      enabled: false,
    },
  ]

  const styles = {
    card: "yp-block-notification-05-card",
    bordered: "yp-block-notification-05-bordered",
    muted: "yp-block-notification-05-muted",
    row: "yp-block-notification-05-row",
    compact: "yp-block-notification-05-compact",
  }
</script>

<Stack class={styles.card}>
  <Heading>Notification topics</Heading><Text class={styles.muted}>
    Choose the example events that send an alert.
  </Text><Fieldset aria-label="Workspace topics" class={styles.bordered}>
    <Stack>
      {#each options as { name, description, enabled } (name)}
        <Wrap class={styles.row}>
          <Stack class={styles.compact}>
            <Text>{name}</Text><Text class={styles.muted}>{description}</Text>
          </Stack><Switch
            data-block-hover="control"
            aria-label={name}
            defaultChecked={enabled}
          />
        </Wrap>
      {/each}
    </Stack>
  </Fieldset>
</Stack>

<style>
  :global(.yp-block-notification-05-bordered) {
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: calc(var(--spacing) * 4);
  }
  :global(.yp-block-notification-05-card) {
    margin-inline: auto;
    max-inline-size: 42rem;
  }

  :global(.yp-block-notification-05-muted) {
    color: var(--muted-foreground);
  }

  :global(.yp-block-notification-05-row) {
    justify-content: space-between;
    align-items: center;
  }

  :global(.yp-block-notification-05-compact) {
    gap: var(--spacing);
  }
</style>
