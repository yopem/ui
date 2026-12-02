<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import type { PricingIntroProps, PricingPlan } from "./pricing-shared"
  import "./pricing-shared.css"
  import PricingCard from "./pricing-card.svelte"
  import PricingFrame from "./pricing-frame.svelte"
  import PricingIntro from "./pricing-intro.svelte"
  import { starterPlan, teamPlan } from "./pricing-shared"

  const defaultPlans = [starterPlan, teamPlan] as const

  const styles = {
    layout: "yp-block-pricing-02-layout",
    plans: "yp-block-pricing-02-plans",
  }
</script>

<script lang="ts">
  let {
    heading = "For you or your team",
    description = "Choose a plan for solo work or shared projects.",
    plans = defaultPlans,
  }: PricingIntroProps & {
    plans?: readonly [PricingPlan, PricingPlan]
  } = $props()
</script>

<PricingFrame {heading}>
  <Grid class={styles.layout}>
    <PricingIntro {heading} {description} /><Grid class={styles.plans}>
      {#each plans as plan (plan.name)}
        <PricingCard {plan} />
      {/each}
    </Grid>
  </Grid>
</PricingFrame>

<style>
  :global(.yp-block-pricing-02-layout) {
    align-items: start;
    gap: calc(var(--spacing) * 8);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  }

  :global(.yp-block-pricing-02-plans) {
    gap: calc(var(--spacing) * 4);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  }
</style>
