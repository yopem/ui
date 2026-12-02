import { getContext, setContext, type Snippet } from "svelte"

export type ChartConfig = Record<
  string,
  { label?: string; icon?: Snippet } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: { light: string; dark: string } }
  )
>

const chartContext = Symbol("chart")

export function useChart() {
  return (
    getContext<(() => ChartConfig) | undefined>(chartContext) ?? emptyConfig
  )
}

export function setChart(config: () => ChartConfig) {
  setContext(chartContext, config)
}

function emptyConfig(): ChartConfig {
  return {}
}

export function getChartColor(item: ChartConfig[string] | undefined) {
  if (item?.theme) return `light-dark(${item.theme.light}, ${item.theme.dark})`

  return item?.color
}

export function getStringField<Value>(value: Value, key: string | undefined) {
  if (!key || value == null || Object(value) !== value) return undefined

  const field: unknown = Object.entries(value).find(
    ([name]) => name === key,
  )?.[1]

  // oxlint-disable-next-line quality/no-runtime-typeof -- Chart data can contain fields of any type.
  return typeof field === "string" ? field : undefined
}
