<script lang="ts">
  import type { ChartLegendItem } from "./types"
  import type { SvelteHTMLElements } from "svelte/elements"
  import { getChartColor, getStringField, useChart } from "@registry/providers/ark-ui-svelte/lib/chart"

  let { keys, items, hideIcon = false, nameKey, ...props }: SvelteHTMLElements["ul"] & {
    keys?: readonly string[]
    items?: readonly ChartLegendItem[]
    hideIcon?: boolean
    nameKey?: string
  } = $props()

  const chart = useChart()

  const entries = $derived(items ?? (keys ?? Object.keys(chart())).map((name): ChartLegendItem => ({ name })))
</script>
<ul data-slot="chart-legend-content" {...props}>
  {#each entries as entry (entry.name)}
    {@const key = getStringField(entry, nameKey) ?? getStringField(entry.payload, nameKey) ?? entry.name}
    {@const config = chart()[key] ?? chart()[entry.name]}
    <li>
      {#if !hideIcon}
        <span
          data-slot="chart-indicator"
          style:background-color={config?.icon ? "transparent" : getChartColor(chart()[key]) ?? getChartColor(chart()[entry.name]) ?? entry.color}
          aria-hidden="true"
        >{@render config?.icon?.()}</span>
      {/if}
      {config?.label ?? entry.name}
    </li>
  {/each}
</ul>
