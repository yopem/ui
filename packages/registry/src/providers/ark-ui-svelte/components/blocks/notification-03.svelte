<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Wrap } from "@registry/providers/ark-ui-svelte/components/ui/wrap/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Fieldset } from "@registry/providers/ark-ui-svelte/components/ui/fieldset/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"

  const options = ["Daily", "Weekly", "Off"] as const

  const schedule = {
    Daily: "Every day at 9:00 UTC",
    Weekly: "Every Monday at 9:00 UTC",
    Off: "No digest scheduled",
  }

  const styles = {
    card: "yp-block-notification-03-card",
    muted: "yp-block-notification-03-muted",
  }
</script>

<script lang="ts">
  let frequency = $state<(typeof options)[number]>(options[0])

  const selectFrequency = (
    event: MouseEvent & { currentTarget: HTMLButtonElement },
  ) => {
    const option = options.find((item) => item === event.currentTarget.value)

    if (option !== undefined) setFrequency(option)
  }

  function setFrequency(value: typeof frequency) {
    frequency = value
  }
</script>

<Card class={styles.card}>
  <CardPanel>
    <Stack>
      <Heading>Notification digest</Heading><Text class={styles.muted}>
        Choose how often to group example notifications into one message.
      </Text><Fieldset aria-label="Digest frequency">
        <Wrap>
          {#each options as option (option)}
            <Button
              data-block-hover="control"
              size="sm"
              type="button"
              variant={frequency === option ? "default" : "outline"}
              aria-pressed={frequency === option}
              value={option}
              onclick={selectFrequency}
            >
              {option}
            </Button>
          {/each}
        </Wrap>
      </Fieldset><output>{schedule[frequency]}</output>
    </Stack>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-notification-03-card) {
    margin-inline: auto;
    max-inline-size: 42rem;
  }

  :global(.yp-block-notification-03-muted) {
    color: var(--muted-foreground);
  }
</style>
