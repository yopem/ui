<script lang="ts">
  import { barY, defineChart } from "@tanstack/charts"
  import { scaleBand } from "@tanstack/charts/scales/band"
  import { scaleLinear } from "@tanstack/charts/scales/linear"
  import { tooltip } from "@tanstack/charts/tooltip"
  import {
    Chart,
    ChartContainer,
    ChartLegendContent,
    ChartTooltipContent,
    type ChartConfig,
  } from "@registry/providers/ark-ui-svelte/components/ui/chart"

  const data = [
    { month: "January", orders: 24, series: "orders" },
    { month: "February", orders: 31, series: "orders" },
    { month: "March", orders: 39, series: "orders" },
  ]

  const config = {
    orders: { label: "Orders", color: "var(--chart-1)" },
  } satisfies ChartConfig

  const definition = defineChart({
    marks: [barY(data, { x: "month", y: "orders", color: "series" })],
    scales: {
      x: { scale: () => scaleBand<string>().padding(0.2) },
      y: { scale: scaleLinear, grid: true },
    },
    color: { domain: ["orders"], range: [config.orders.color] },
    tooltip: {
      use: tooltip,
      items: [{ field: "orders", label: config.orders.label }],
    },
  })
</script>

<ChartContainer {config}>
  <Chart ariaLabel="Orders by month" {definition} height={220}>
    {#snippet tooltipBody(context)}
      <div class="tooltip">
        <ChartTooltipContent {context} />
      </div>
    {/snippet}
  </Chart>
  <ChartLegendContent aria-label="Chart legend" />
  <table>
    <caption>Monthly order totals</caption>
    <thead>
      <tr><th scope="col">Month</th><th scope="col">Orders</th></tr>
    </thead>
    <tbody>
      {#each data as { month, orders } (month)}
        <tr><th scope="row">{month}</th><td>{orders}</td></tr>
      {/each}
    </tbody>
  </table>
</ChartContainer>

<style>
  .tooltip {
    padding: calc(var(--spacing) * 2);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    background: var(--popover);
    color: var(--popover-foreground);
  }

  table {
    min-inline-size: 14rem;
    border-collapse: collapse;
    margin-block-start: calc(var(--spacing) * 2);
  }

  caption,
  th,
  td {
    padding: var(--spacing) calc(var(--spacing) * 2);
    text-align: start;
  }

  thead {
    border-block-end: 1px solid var(--border);
  }
</style>
