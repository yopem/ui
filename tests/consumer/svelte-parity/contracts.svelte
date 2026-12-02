<script lang="ts">
  import { LocaleProvider } from "@ark-ui/svelte/locale"
  import { AbsoluteCenter, type AbsoluteCenterAxis } from "@registry/providers/ark-ui-svelte/components/ui/absolute-center"
  import { Float, type FloatPlacement } from "@registry/providers/ark-ui-svelte/components/ui/float"
  import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, type TableVariant } from "@registry/providers/ark-ui-svelte/components/ui/table"
  import { Tabs, TabsList, TabsPanel, TabsTab, type TabsSize, type TabsVariant } from "@registry/providers/ark-ui-svelte/components/ui/tabs"
  import { createToaster, toastManager, ToastProvider, type ToastPosition } from "@registry/providers/ark-ui-svelte/components/ui/toast"
  import { ChartContainer, ChartLegendContent, type ChartLegendItem } from "@registry/providers/ark-ui-svelte/components/ui/chart"

  let { scenario }: { scenario: string } = $props()

  let rtl = $state(false)

  let large = $state(false)

  const axes: AbsoluteCenterAxis[] = ["horizontal", "vertical"]

  const placements: FloatPlacement[] = ["top-start", "top-center", "top-end", "middle-start", "middle-center", "middle-end", "bottom-start", "bottom-center", "bottom-end"]

  const card: TableVariant = "card"

  const underline: TabsVariant = "underline"

  const small: TabsSize = "sm"

  const toastPlacement: ToastPosition = scenario === "toast-center" ? "top" : "top-start"

  const customToaster = createToaster({ placement: toastPlacement, offsets: "24px" })

  const toaster = scenario === "toast-default" ? toastManager : customToaster

  const legend: ChartLegendItem[] = [
    { name: "series", payload: { key: "orders" }, color: "purple" },
    { name: "Returns", color: "green" },
  ]
</script>

{#if scenario === "layout"}
  <button onclick={() => (rtl = !rtl)}>Change direction</button>
  <div data-testid="frame" dir={rtl ? "rtl" : "ltr"} style="position: relative; width: 240px; height: 160px">
    <AbsoluteCenter class="box" data-testid="center-default">Both</AbsoluteCenter>
    {#each axes as axis (axis)}
      <AbsoluteCenter {axis} class="box" data-testid={axis}>{axis}</AbsoluteCenter>
    {/each}
    <AbsoluteCenter axis="vertical" class="box offset" data-testid="override">Override</AbsoluteCenter>
    <Float class="box" data-testid="float-default">Default</Float>
    {#each placements as placement (placement)}
      <Float {placement} class="box" data-testid={placement}>{placement}</Float>
    {/each}
  </div>
{:else if scenario === "table"}
  {#snippet rows()}
    <TableHeader><TableRow><TableHead scope="col">Order number</TableHead></TableRow></TableHeader>
    <TableBody>
      <TableRow><TableCell>First order</TableCell></TableRow>
      <TableRow data-state="selected"><TableCell>Second order</TableCell></TableRow>
    </TableBody>
  {/snippet}
  <div style="width: 96px" dir="rtl">
    <Table aria-label="Default table">{@render rows()}</Table>
    <Table variant={card} rowBorders aria-label="Card table">{@render rows()}</Table>
    <Table variant={card} aria-label="Borderless card">{@render rows()}</Table>
  </div>
{:else if scenario === "tabs"}
  <button onclick={() => (large = !large)}>Change tab size</button>
  <Tabs defaultValue="overview">
    <TabsList aria-label="Horizontal tabs" size={large ? "lg" : small}>
      <TabsTab value="overview">Overview</TabsTab>
      <TabsTab size="default" value="activity">Activity</TabsTab>
    </TabsList>
    <TabsPanel value="overview">Project summary</TabsPanel>
    <TabsPanel value="activity">Recent updates</TabsPanel>
  </Tabs>
  <LocaleProvider locale="ar">
  <Tabs defaultValue="one" orientation="vertical">
    <TabsList aria-label="Vertical tabs" variant={underline}>
      <TabsTab value="one">One</TabsTab>
      <TabsTab value="two">Two</TabsTab>
    </TabsList>
    <TabsPanel value="one">First panel</TabsPanel>
    <TabsPanel value="two">Second panel</TabsPanel>
  </Tabs>
  </LocaleProvider>
{:else if scenario.startsWith("toast-")}
  <button onclick={() => (rtl = !rtl)}>Change direction</button>
  <ToastProvider {toaster} dir={rtl ? "rtl" : "ltr"}>
    <button onclick={() => toaster.create({ title: "Saved", duration: 60000 })}>Notify</button>
    <button onclick={() => toaster.create({ title: "Ready", duration: 60000 })}>Notify again</button>
  </ToastProvider>
{:else if scenario === "legend"}
  <button onclick={() => (rtl = !rtl)}>Toggle legend icons</button>
  <ChartContainer config={{ orders: { label: "Orders", color: "blue" } }}>
    <ChartLegendContent items={legend} nameKey="key" hideIcon={rtl} aria-label="Chart series" />
    <ChartLegendContent keys={["orders"]} aria-label="Chart keys" />
  </ChartContainer>
{/if}

<style>
  :global(.box) { width: 90px; height: 20px; }
  :global(.offset) { inset-inline-start: 12px; }
</style>
