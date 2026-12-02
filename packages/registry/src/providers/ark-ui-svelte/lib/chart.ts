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
