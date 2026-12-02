<script lang="ts">
  import Contracts from "./contracts.svelte"
  import { barY, defineChart } from "@tanstack/charts"
  import { scaleBand } from "@tanstack/charts/scales/band"
  import { scaleLinear } from "@tanstack/charts/scales/linear"
  import { tooltip } from "@tanstack/charts/tooltip"
  import {
    Chart,
    ChartContainer,
    ChartTooltipContent,
  } from "@registry/providers/ark-ui-svelte/components/ui/chart"
  import {
    Sidebar,
    SidebarProvider,
    SidebarTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar"
  import {
    AlertDialog,
    AlertDialogPopup,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/alert-dialog"
  import {
    Dialog,
    DialogPopup,
    DialogTitle,
    DialogTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/dialog"
  import {
    Drawer,
    DrawerPopup,
    DrawerTitle,
    DrawerTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/drawer"
  import {
    Popover,
    PopoverPopup,
    PopoverTitle,
    PopoverTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/popover"
  import {
    Sheet,
    SheetPopup,
    SheetTitle,
    SheetTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/sheet"

  let { scenario }: { scenario: string } = $props()

  const sides = ["left", "right", "top", "bottom"] as const

  let showChart = $state(false)

  let compact = $state(false)

  let height = $state(200)

  let index = $state(1)

  let focused = $state("")

  let rendered = $state(false)

  let controlled = $state(true)

  let sidebarChanges = $state(0)

  const data = [
    { month: "Jan", orders: 24, series: "orders" },
    { month: "Feb", orders: 31, series: "orders" },
    { month: "Mar", orders: 39, series: "orders" },
  ]

  const definition = defineChart({
    marks: [barY(data, { x: "month", y: "orders", color: "series" })],
    scales: {
      x: { scale: () => scaleBand<string>().padding(0.2) },
      y: { scale: scaleLinear },
    },
    tooltip: { use: tooltip, items: [{ field: "orders", label: "Orders" }] },
  })

  const config = {
    Feb: { label: "February" },
    units: { label: "Units", color: "#2563eb" },
  }

  function mountChart() {
    index = scenario === "invalid-chart" ? 99 : 1
    showChart = true
  }

  function countChange() {
    sidebarChanges += 1
  }
</script>

{#if scenario.startsWith("contract-")}
  <Contracts scenario={scenario.slice("contract-".length)} />
{:else if scenario.endsWith("chart")}
  <button onclick={mountChart}>Mount chart</button>
  <button onclick={() => (compact = !compact)}>Toggle tooltip details</button>
  <button
    onclick={() => {
      height += 20
      index = 2
    }}
  >
    Update chart
  </button>
  <output aria-label="Chart events">
    {rendered ? focused || "none" : "waiting"}
  </output>
  {#if showChart}
    <ChartContainer {config}>
      <Chart
        ariaLabel="Orders by month"
        {definition}
        {height}
        defaultIndex={index}
        onRender={() => (rendered = true)}
        onFocusChange={(point) => (focused = point?.datum.month ?? "")}
      >
        {#snippet tooltipBody(context)}
          <ChartTooltipContent
            {context}
            indicator="dashed"
            labelKey="month"
            nameKey="series"
            hideLabel={compact}
            hideIndicator={compact}
            getRowPayload={() => ({ series: "units" })}
          >
            {#snippet labelFormatter(label)}<strong>
                Month: {label}
              </strong>{/snippet}
            {#snippet formatter(value, name, rowIndex, details)}
              <span>
                {name}
                {rowIndex + 1}: {value} ({details.primaryPoint?.datum.month})
              </span>
            {/snippet}
          </ChartTooltipContent>
        {/snippet}
      </Chart>
    </ChartContainer>
  {/if}
{:else if scenario === "sidebar" || scenario === "controlled-sidebar"}
  <output aria-label="Sidebar changes">{sidebarChanges}</output>
  {#snippet sidebarContent()}
    <SidebarTrigger />
    <Sidebar aria-label="Workspace">Workspace navigation</Sidebar>
  {/snippet}
  {#if scenario === "controlled-sidebar"}
    <SidebarProvider bind:open={controlled} onOpenChange={countChange}>
      {@render sidebarContent()}
    </SidebarProvider>
  {:else}
    <SidebarProvider onOpenChange={countChange}>
      {@render sidebarContent()}
    </SidebarProvider>
  {/if}
{:else}
  <Dialog>
    <DialogTrigger>Open dialog</DialogTrigger>
    <DialogPopup><DialogTitle>Demo dialog</DialogTitle></DialogPopup>
  </Dialog>
  <AlertDialog>
    <AlertDialogTrigger>Open alert</AlertDialogTrigger>
    <AlertDialogPopup>
      <AlertDialogTitle>Demo alert</AlertDialogTitle>
    </AlertDialogPopup>
  </AlertDialog>
  <Dialog>
    <DialogTrigger>Open mobile dialog</DialogTrigger>
    <DialogPopup variant="bottom-mobile">
      <DialogTitle>Mobile dialog</DialogTitle>
    </DialogPopup>
  </Dialog>
  {#each sides as side (side)}
    <Sheet>
      <SheetTrigger>Open {side} sheet</SheetTrigger>
      <SheetPopup {side}><SheetTitle>Demo sheet</SheetTitle></SheetPopup>
    </Sheet>
  {/each}
  <Drawer>
    <DrawerTrigger>Open drawer</DrawerTrigger>
    <DrawerPopup><DrawerTitle>Demo drawer</DrawerTitle></DrawerPopup>
  </Drawer>
  <Popover>
    <PopoverTrigger>Open popover</PopoverTrigger>
    <PopoverPopup><PopoverTitle>Demo popover</PopoverTitle></PopoverPopup>
  </Popover>
{/if}
