<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"
  import { useChart as getChart } from "@registry/providers/ark-ui-svelte/lib/chart"

  let { keys, ...props }: SvelteHTMLElements["ul"] & { keys?: string[] } =
    $props()

  const chart = getChart()
</script>

<ul data-slot="chart-legend-content" {...props}>
  {#each keys ?? Object.keys(chart()) as key (key)}
    <li>
      <span
        data-slot="chart-indicator"
        style:background-color={chart()[key]?.color}
        aria-hidden="true"
      ></span>{chart()[key]?.label ?? key}
    </li>
  {/each}
</ul>
