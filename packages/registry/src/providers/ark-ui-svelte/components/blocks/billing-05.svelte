<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Wrap } from "@registry/providers/ark-ui-svelte/components/ui/wrap/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Fieldset } from "@registry/providers/ark-ui-svelte/components/ui/fieldset/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Meter } from "@registry/providers/ark-ui-svelte/components/ui/meter/index"

  const periods = ["This month", "Last month"] as const

  const usage = [
    {
      name: "Storage",
      unit: "GB",
      maximum: 100,
      "This month": 64,
      "Last month": 52,
    },
    {
      name: "Export jobs",
      unit: "jobs",
      maximum: 500,
      "This month": 175,
      "Last month": 310,
    },
  ]

  const styles = {
    card: "yp-block-billing-05-card",
    row: "yp-block-billing-05-row",
    group: "yp-block-billing-05-group",
    value: "yp-block-billing-05-value",
  }
</script>

<script lang="ts">
  let period = $state<(typeof periods)[number]>("This month")

  const selectPeriod = (
    event: MouseEvent & { currentTarget: HTMLButtonElement },
  ) => {
    const option = periods.find((item) => item === event.currentTarget.value)

    if (option !== undefined) setPeriod(option)
  }

  function setPeriod(value: typeof period) {
    period = value
  }
</script>

<Card class={styles.card}>
  <CardPanel>
    <Stack>
      <Heading>Usage limits</Heading><Text>
        Compare sample usage against the limits for each period.
      </Text><Fieldset aria-label="Usage period">
        <Wrap>
          {#each periods as option (option)}
            <Button
              data-block-hover="control"
              size="sm"
              variant={period === option ? "default" : "outline"}
              aria-pressed={period === option}
              value={option}
              onclick={selectPeriod}
            >
              {option}
            </Button>
          {/each}
        </Wrap>
      </Fieldset>{#each usage as { name, maximum, unit, ...amounts } (name)}
        <Stack class={styles.group}>
          <Wrap class={styles.row}>
            <Text>{name}</Text><Text class={styles.value}>
              {amounts[period]}of {maximum}{unit}
            </Text>
          </Wrap><Meter
            aria-label={`${name}, ${period.toLowerCase()}`}
            value={amounts[period]}
            max={maximum}
          />
        </Stack>
      {/each}
    </Stack>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-billing-05-card) {
    margin-inline: auto;
    max-inline-size: 42rem;
  }

  :global(.yp-block-billing-05-row) {
    justify-content: space-between;
  }

  :global(.yp-block-billing-05-group) {
    gap: var(--spacing);
  }

  :global(.yp-block-billing-05-value) {
    font-variant-numeric: tabular-nums;
  }
</style>
