<script
  lang="ts"
  generics="TDatum, TXValue extends ChartValue = ChartValue, TYValue extends ChartValue = ChartValue"
>
  import type { ChartTooltipBodySnippetContext } from "@tanstack/charts/svelte"
  import type { ChartValue } from "@tanstack/charts"

  let {
    context,
  }: { context: ChartTooltipBodySnippetContext<TDatum, TXValue, TYValue> } =
    $props()
</script>

<div data-slot="chart-tooltip-content">{@render context.defaultBody()}</div>
