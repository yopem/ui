<script lang="ts">
  import type { PricingPlan } from "./pricing-shared"
  import "./pricing-shared.css"
  import { styles } from "./pricing-shared"

  let { features }: Pick<PricingPlan, "features"> = $props()
</script>

{#if features.length}<ul class={styles.features}>
    {#each features as feature (feature)}
      <li>{feature}</li>
    {/each}
  </ul>{/if}
