<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"
  import { setChart, type ChartConfig } from "@registry/providers/ark-ui-svelte/lib/chart"

  type Props = SvelteHTMLElements["div"] & {
    ref?: HTMLElementTagNameMap["div"] | null
  } & { config: ChartConfig }

  let { children, ref = $bindable(null), config, ...props }: Props = $props()

  setChart(() => config)
</script>

<div data-slot="chart-container" {...props} bind:this={ref}>
  {@render children?.()}
</div>
