<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import type { PricingIntroProps, PricingPlan } from "./pricing-shared"
  import "./pricing-shared.css"
  import PricingCard from "./pricing-card.svelte"
  import PricingFrame from "./pricing-frame.svelte"
  import PricingIntro from "./pricing-intro.svelte"
  import { starterPlan } from "./pricing-shared"

  const styles = {
    layout: "yp-block-pricing-01-layout",
  }
</script>

<script lang="ts">
  let {
    heading = "One plan to get started",
    description = "Get the tools you need for your first project.",
    plan = starterPlan,
  }: PricingIntroProps & { plan?: PricingPlan } = $props()
</script>

<PricingFrame {heading}>
  <Stack class={styles.layout}>
    <PricingIntro {heading} {description} centered /><PricingCard
      {plan}
      primary
    />
  </Stack>
</PricingFrame>

<style>
  :global(.yp-block-pricing-01-layout) {
    gap: calc(var(--spacing) * 8);
    margin-inline: auto;
    max-inline-size: 28rem;
  }
</style>
