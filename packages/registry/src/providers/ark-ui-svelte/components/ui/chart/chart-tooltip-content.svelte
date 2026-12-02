<script
  lang="ts"
  generics="TDatum, TXValue extends ChartValue = ChartValue, TYValue extends ChartValue = ChartValue"
>
  import type { ChartTooltipRow, ChartValue } from "@tanstack/charts"
  import type { ChartTooltipContentProps } from "./types"
  import {
    getChartColor,
    getStringField,
    useChart,
  } from "@registry/providers/ark-ui-svelte/lib/chart"

  let {
    context,
    indicator = "dot",
    hideLabel = false,
    hideIndicator = false,
    nameKey,
    labelKey,
    getRowPayload,
    color,
    formatter,
    labelFormatter,
    ...props
  }: ChartTooltipContentProps<TDatum, TXValue, TYValue> = $props()

  const chart = useChart()

  const config = $derived(chart())

  const content = $derived(context.content)

  const labelKeyValue = $derived(
    getStringField(context.primaryPoint?.datum, labelKey),
  )



  function getRowKey(row: ChartTooltipRow, index: number) {
    const matchingPoints = context.points.filter(
      (point) => point.groupLabel === row.label,
    )

    const point =
      context.points.length === 1
        ? context.points[0]
        : matchingPoints.length === 1
          ? matchingPoints[0]
          : undefined

    const payload = getRowPayload
      ? getRowPayload(row, index, context)
      : point?.datum

    return (
      getStringField(row, nameKey) ??
      getStringField(payload, nameKey) ??
      row.label
    )
  }
</script>

<div data-slot="chart-tooltip-content" {...props}>
  {#if typeof content === "string"}
    {content}
  {:else}
    {@const label = labelKeyValue
      ? (config[labelKeyValue]?.label ?? labelKeyValue)
      : content.title}
    {#if !hideLabel && label != null}
      <div data-slot="chart-tooltip-label">
        {#if labelFormatter}{@render labelFormatter(
            label,
            context,
          )}{:else}{label}{/if}
      </div>
    {/if}
    {#each content.rows as row, index}
      {@const key = getRowKey(row, index)}
      {@const item = config[key] ?? config[row.label]}
      {@const fill =
        color ??
        getChartColor(config[key]) ??
        getChartColor(config[row.label]) ??
        row.color ??
        content.color ??
        "var(--muted-foreground)"}
      <div data-slot="chart-tooltip-row">
        {#if !hideIndicator}
          {#if item?.icon}
            <span data-slot="chart-tooltip-icon" aria-hidden="true">
              {@render item.icon()}
            </span>
          {:else}
            <span
              aria-hidden="true"
              data-slot="chart-tooltip-indicator"
              data-indicator={indicator}
              style:--indicator-color={fill}
            ></span>
          {/if}
        {/if}
        {#if formatter}
          {@render formatter(row.value, key, index, context)}
        {:else}
          <span>{item?.label ?? row.label}</span>
          <span data-slot="chart-tooltip-value">{row.value}</span>
        {/if}
      </div>
    {/each}
  {/if}
</div>
