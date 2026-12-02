<script module lang="ts">
  import { clsx } from "clsx"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import type { PricingIntroProps, PricingOffer } from "./pricing-shared"
  import "./pricing-shared.css"
  import PricingActionLink from "./pricing-action-link.svelte"
  import PricingAmount from "./pricing-amount.svelte"
  import PricingFrame from "./pricing-frame.svelte"
  import PricingIntro from "./pricing-intro.svelte"
  import { starterPlan, teamPlan } from "./pricing-shared"

  export interface PricingComparisonRow {
    feature: string
    values: readonly [string, string]
  }

  const defaultPlans = [starterPlan, teamPlan] as const

  const defaultRows: readonly PricingComparisonRow[] = [
    { feature: "Workspaces", values: ["1", "5"] },
    { feature: "Projects", values: ["3", "Unlimited"] },
    { feature: "Support", values: ["Email", "Priority"] },
  ]

  const styles = {
    layout: "yp-block-pricing-04-layout",
    table: "yp-block-pricing-04-table",
    cell: "yp-block-pricing-04-cell",
    header: "yp-block-pricing-04-header",
    footer: "yp-block-pricing-04-footer",
  }
</script>

<script lang="ts">
  let {
    heading = "Compare plans",
    description = "Check what each plan includes before you choose.",
    plans = defaultPlans,
    rows = defaultRows,
  }: PricingIntroProps & {
    plans?: readonly [PricingOffer, PricingOffer]
    rows?: readonly PricingComparisonRow[]
  } = $props()

  const [firstPlan, secondPlan] = $derived(plans)
</script>

<PricingFrame {heading}>
  <Stack class={styles.layout}>
    <PricingIntro {heading} {description} />
    <table aria-label={heading} class={styles.table}>
      <thead>
        <tr>
          <th scope="col" class={clsx(styles.cell, styles.header)}>
            Feature
          </th>{#each plans as plan (plan.name)}
            <th scope="col" class={clsx(styles.cell, styles.header)}>
              {plan.name}<PricingAmount
                price={plan.price}
                period={plan.period}
              />
            </th>
          {/each}
        </tr>
      </thead><tbody>
        {#each rows as { feature, values: [first, second] } (feature)}
          <tr>
            <th scope="row" class={styles.cell}>{feature}</th><td
              class={styles.cell}
            >
              {first}
            </td><td class={styles.cell}>{second}</td>
          </tr>
        {/each}
      </tbody><tfoot>
        <tr>
          <th scope="row" class={clsx(styles.cell, styles.footer)}>
            Select a plan
          </th><td class={clsx(styles.cell, styles.footer)}>
            <PricingActionLink action={firstPlan.action} />
          </td><td class={clsx(styles.cell, styles.footer)}>
            <PricingActionLink action={secondPlan.action} primary />
          </td>
        </tr>
      </tfoot>
    </table>
  </Stack>
</PricingFrame>

<style>
  :global(.yp-block-pricing-04-layout) {
    gap: calc(var(--spacing) * 8);
  }

  :global(.yp-block-pricing-04-table) {
    background-color: var(--card);
    border-collapse: collapse;
    color: var(--card-foreground);
    inline-size: 100%;
    table-layout: fixed;
  }

  :global(.yp-block-pricing-04-cell) {
    border-block-end: 1px solid var(--border);
    padding: clamp(var(--spacing), 2vi, var(--spacing) * 4);
    text-align: start;
    vertical-align: middle;
  }

  :global(.yp-block-pricing-04-header) {
    background-color: var(--muted);
    font-weight: 600;
    vertical-align: top;
  }

  :global(.yp-block-pricing-04-footer) {
    border-block-end: 0;
  }
</style>
