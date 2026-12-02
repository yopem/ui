import type { ChartTooltipRow, ChartValue } from "@tanstack/charts"
import type { ChartTooltipBodySnippetContext } from "@tanstack/charts/svelte"
import type { Snippet } from "svelte"
import type { SvelteHTMLElements } from "svelte/elements"

type Context<
  TDatum,
  TXValue extends ChartValue,
  TYValue extends ChartValue,
> = ChartTooltipBodySnippetContext<TDatum, TXValue, TYValue>

export type ChartTooltipContentProps<
  TDatum,
  TXValue extends ChartValue = ChartValue,
  TYValue extends ChartValue = ChartValue,
> = SvelteHTMLElements["div"] & {
  context: Context<TDatum, TXValue, TYValue>
  indicator?: "dot" | "line" | "dashed"
  hideLabel?: boolean
  hideIndicator?: boolean
  nameKey?: string
  labelKey?: string
  getRowPayload?: (
    row: ChartTooltipRow,
    index: number,
    context: Context<TDatum, TXValue, TYValue>,
  ) => object | undefined
  color?: string
  formatter?: Snippet<
    [
      value: string,
      name: string,
      index: number,
      context: Context<TDatum, TXValue, TYValue>,
    ]
  >
  labelFormatter?: Snippet<
    [label: string, context: Context<TDatum, TXValue, TYValue>]
  >
}

export interface ChartLegendItem {
  name: string
  color?: string
  payload?: object
}
