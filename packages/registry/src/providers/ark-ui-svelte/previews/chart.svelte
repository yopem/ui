<script lang="ts">
  import { ChartContainer, ChartLegendContent } from "@registry/providers/ark-ui-svelte/components/ui/chart"
</script>

<ChartContainer config={{ orders: { label: "Orders", color: "var(--chart-1)" } }}>
<ChartLegendContent />
</ChartContainer>
