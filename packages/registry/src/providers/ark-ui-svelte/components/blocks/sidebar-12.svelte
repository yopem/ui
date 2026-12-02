<script module lang="ts">
  import { parseDate, type DateValue } from "@ark-ui/svelte/date-picker"
  import SidebarWorkspace from "./sidebar-workspace.svelte"
  import { Calendar } from "@registry/providers/ark-ui-svelte/components/ui/calendar/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarProvider,
    SidebarRail,
    SidebarTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import SidebarAccount from "./sidebar-account.svelte"
  import SidebarCalendars from "./sidebar-calendars.svelte"

  const styles = {
    frame: "yp-block-sidebar-12-frame",
    calendar: "yp-block-sidebar-12-calendar",
    calendarHeader: "yp-block-sidebar-12-calendar-header",
    panel: "yp-block-sidebar-12-panel",
    pageTitle: "yp-block-sidebar-12-page-title",
  }
</script>

<script lang="ts">
  let sidebarRef = $state<HTMLDivElement | null>(null)

  const sidebarPortalProps = $derived({ container: sidebarRef })

  let selected = $state("October 2024")

  const handleSelection = (
    event: MouseEvent & { currentTarget: HTMLElement },
  ) => {
    const selection = event.currentTarget.dataset.selection

    if (selection !== undefined) setSelected(selection)
  }

  let date = $state<DateValue[]>([parseDate("2024-10-01")])

  function monthChange(month: Date) {
    setSelected(
      month.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }),
    )
  }

  const handleMonthChange = monthChange

  function setSelected(value: typeof selected) {
    selected = value
  }
</script>

{#snippet content1()}
  <Heading class={styles.pageTitle}>{selected}</Heading>
{/snippet}

{#snippet content2()}
  <SidebarTrigger data-block-hover="control" />
{/snippet}

<SidebarProvider class={styles.frame}>
  <Sidebar bind:ref={sidebarRef} class={styles.panel}>
    <SidebarHeader class={styles.calendarHeader}>
      <Text>Calendar</Text><Calendar
        selectionMode="single"
        defaultFocusedValue={parseDate("2024-10-01")}
        bind:value={date}
        onVisibleRangeChange={({ visibleRange }) =>
          handleMonthChange(visibleRange.start.toDate("UTC"))}
        class={styles.calendar}
      />
    </SidebarHeader><SidebarContent>
      <SidebarCalendars />
    </SidebarContent><SidebarAccount
      {selected}
      portalProps={sidebarPortalProps}
      {handleSelection}
    /><SidebarRail />
  </Sidebar><SidebarWorkspace
    title={content1}
    trigger={content2}
    layout="calendar"
  />
</SidebarProvider>

<style>
  :global(.yp-block-sidebar-12-frame) {
    position: relative;
    block-size: 100svh;
    min-block-size: 0;
    overflow: hidden;
    background-color: var(--background);
  }

  :global(.yp-block-sidebar-12-calendar) {
    --cell-size: min(2.25rem, calc((100cqi - 1rem) / 7));
    max-inline-size: 100%;
    align-self: center;
  }

  @media (min-width: 640px) {
    :global(.yp-block-sidebar-12-calendar) {
      --cell-size: min(2.25rem, calc((100cqi - 1rem) / 7));
    }
  }

  :global(.yp-block-sidebar-12-calendar-header) {
    container-type: inline-size;
  }

  @media (min-width: 800px) {
    :global(.yp-block-sidebar-12-panel) {
      position: absolute;
      block-size: auto;
    }
  }

  :global(.yp-block-sidebar-12-page-title) {
    font-size: 0.875rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }
</style>
