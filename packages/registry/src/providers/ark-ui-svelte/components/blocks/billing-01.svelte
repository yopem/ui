<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Wrap } from "@registry/providers/ark-ui-svelte/components/ui/wrap/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Fieldset } from "@registry/providers/ark-ui-svelte/components/ui/fieldset/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"

  const periods = ["Monthly", "Yearly"] as const

  type BillingPeriod = (typeof periods)[number]

  const plans = [
    {
      name: "Studio",
      monthly: 12,
      yearly: 120,
      description: "For one workspace with up to five seats.",
    },
    {
      name: "Agency",
      monthly: 32,
      yearly: 320,
      description: "For up to five workspaces with 20 seats.",
    },
  ]

  const styles = {
    layout: "yp-block-billing-01-layout",
    plans: "yp-block-billing-01-plans",
    name: "yp-block-billing-01-name",
    price: "yp-block-billing-01-price",
    action: "yp-block-billing-01-action",
  }
</script>

<script lang="ts">
  let period = $state<BillingPeriod>("Monthly")

  let selection = $state<{
    plan: string
    period: BillingPeriod
  } | null>(null)

  const selectPeriod = (
    event: MouseEvent & { currentTarget: HTMLButtonElement },
  ) => {
    const option = periods.find((item) => item === event.currentTarget.value)

    if (option !== undefined) setPeriod(option)
  }

  const selectPlan = (
    event: MouseEvent & { currentTarget: HTMLButtonElement },
  ) => {
    setSelection({ plan: event.currentTarget.value, period })
  }

  function setPeriod(value: typeof period) {
    period = value
  }

  function setSelection(value: typeof selection) {
    selection = value
  }
</script>

<Stack class={styles.layout}>
  <Heading>Compare plans</Heading><Text>
    Choose an example plan. This preview does not start a subscription.
  </Text><Fieldset aria-label="Billing period">
    <Wrap>
      {#each periods as option (option)}
        <Button
          data-block-hover="control"
          size="sm"
          variant={period === option ? "default" : "outline"}
          aria-pressed={option === period}
          value={option}
          onclick={selectPeriod}
        >
          {option}
        </Button>
      {/each}
    </Wrap>
  </Fieldset><Grid class={styles.plans}>
    {#each plans as { name, monthly, yearly, description } (name)}
      <Card>
        <CardPanel>
          <Stack>
            <Text class={styles.name}>{name}</Text><Text class={styles.price}>
              {#if period === "Monthly"}{`$${monthly} / month`}{:else}{`$${yearly} / year`}{/if}
            </Text><Text>{description}</Text><Button
              data-block-hover="control"
              variant="outline"
              aria-pressed={selection?.plan === name &&
                selection.period === period}
              value={name}
              onclick={selectPlan}
              class={styles.action}
            >
              Select {name}
            </Button>
          </Stack>
        </CardPanel>
      </Card>
    {/each}
  </Grid><output>
    {#if selection}{`Selected ${selection.plan}, ${selection.period.toLowerCase()} billing, for this preview.`}{/if}
  </output>
</Stack>

<style>
  :global(.yp-block-billing-01-layout) {
    margin-inline: auto;
    max-inline-size: 48rem;
  }

  :global(.yp-block-billing-01-plans) {
    gap: calc(var(--spacing) * 4);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  }

  :global(.yp-block-billing-01-name) {
    font-weight: 600;
  }

  :global(.yp-block-billing-01-price) {
    font-size: 1.75rem;
    font-variant-numeric: tabular-nums;
  }

  :global(.yp-block-billing-01-action) {
    align-self: start;
  }
</style>
