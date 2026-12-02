<script
  lang="ts"
  generics="TDatum, TXValue extends ChartValue = ChartValue, TYValue extends ChartValue = ChartValue"
>
  import type { ChartTooltipRow, ChartValue } from "@tanstack/charts"
  import type { ChartTooltipBodySnippetContext } from "@tanstack/charts/svelte"
  import type { Snippet } from "svelte"
  import type { SvelteHTMLElements } from "svelte/elements"
  import {
    getChartColor,
    useChart,
  } from "@registry/providers/ark-ui-svelte/lib/chart"

  type Context = ChartTooltipBodySnippetContext<TDatum, TXValue, TYValue>

  type Props = SvelteHTMLElements["div"] & {
    context: Context
    indicator?: "dot" | "line" | "dashed"
    hideLabel?: boolean
    hideIndicator?: boolean
    nameKey?: string
    labelKey?: string
    getRowPayload?: (
      row: ChartTooltipRow,
      index: number,
      context: Context,
    ) => object | undefined
    color?: string
    formatter?: Snippet<
      [value: string, name: string, index: number, context: Context]
    >
    labelFormatter?: Snippet<[label: string, context: Context]>
  }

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
  }: Props = $props()

  const chart = useChart()

  const config = $derived(chart())

  const content = $derived(context.content)

  const labelKeyValue = $derived(
    getStringField(context.primaryPoint?.datum, labelKey),
  )

  function getStringField<Value>(value: Value, key: string | undefined) {
    if (!key || value == null || Object(value) !== value) return undefined

    const field: unknown = Object.entries(value).find(
      ([name]) => name === key,
    )?.[1]

    // oxlint-disable-next-line quality/no-runtime-typeof -- Chart data can contain fields of any type.
    return typeof field === "string" ? field : undefined
  }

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
