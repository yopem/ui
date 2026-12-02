<script
  lang="ts"
  generics="TDatum, TXValue extends ChartValue = ChartValue, TYValue extends ChartValue = ChartValue"
>
  import type { ChartValue } from "@tanstack/charts"
  import { Chart, type ChartProps } from "@tanstack/charts/svelte"

  let props: ChartProps<TDatum, TXValue, TYValue> = $props()
</script>

<Chart {...props} />
