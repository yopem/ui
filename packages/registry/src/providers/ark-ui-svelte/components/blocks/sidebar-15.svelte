<script module lang="ts">
  import { parseDate, type DateValue } from "@ark-ui/svelte/date-picker"
  import type { Snippet } from "svelte"
  import BlockSelect from "./block-select.svelte"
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
  import { GalleryVerticalEnd as GalleryVerticalEndIcon } from "@lucide/svelte"
  import {
    Blocks as BlocksIcon,
    Calendar as CalendarIcon,
    House as HomeIcon,
    Inbox as InboxIcon,
    MessageCircleQuestionMark as MessageCircleQuestionIcon,
    Search as SearchIcon,
    Settings2 as Settings2Icon,
    Sparkles as SparklesIcon,
    Trash2 as Trash2Icon,
  } from "@lucide/svelte"
  import SidebarAccount from "./sidebar-account.svelte"
  import SidebarCalendars from "./sidebar-calendars.svelte"
  import SidebarWorkspaceSections from "./sidebar-workspace-sections.svelte"
  import SidebarNavigationGroups from "./sidebar-navigation-groups.svelte"
  import SidebarIdentity from "./sidebar-identity.svelte"
  import SidebarWorkspace from "./sidebar-workspace.svelte"
  import { sidebarWorkspaceOptions } from "./sidebar-workspace"
  import "./sidebar-workspace.css"

  const workspaces = [
    {
      name: "Personal Life Management",
      pages: [
        "Daily Journal & Reflection",
        "Health & Wellness Tracker",
        "Personal Growth & Learning Goals",
      ],
    },
    {
      name: "Professional Development",
      pages: [
        "Career Objectives & Milestones",
        "Skill Acquisition & Training Log",
        "Networking Contacts & Events",
      ],
    },
    {
      name: "Creative Projects",
      pages: [
        "Writing Ideas & Story Outlines",
        "Art & Design Portfolio",
        "Music Composition & Practice Log",
      ],
    },
    {
      name: "Home Management",
      pages: [
        "Household Budget & Expense Tracking",
        "Home Maintenance Schedule & Tasks",
        "Family Calendar & Event Planning",
      ],
    },
    {
      name: "Travel & Adventure",
      pages: [
        "Trip Planning & Itineraries",
        "Travel Bucket List & Inspiration",
        "Travel Journal & Photo Gallery",
      ],
    },
  ]

  const groups = [
    { title: "Workspace", items: ["Search", "Ask AI", "Home", "Inbox"] },
    {
      title: "Favorites",
      items: [
        "Project Management & Task Tracking",
        "Family Recipe Collection & Meal Planning",
        "Fitness Tracker & Workout Routines",
        "Book Notes & Reading List",
        "Sustainable Gardening Tips & Plant Care",
        "Language Learning Progress & Resources",
        "Home Renovation Ideas & Budget Tracker",
        "Personal Finance & Investment Portfolio",
        "Movie & TV Show Watchlist with Reviews",
        "Daily Habit Tracker & Goal Setting",
      ],
    },
    {
      title: "Support",
      items: ["Calendar", "Settings", "Templates", "Trash", "Help"],
    },
  ]

  const styles = {
    frame: "yp-block-sidebar-15-frame",
    panel: "yp-block-sidebar-15-panel",
    calendarPanel: "yp-block-sidebar-15-calendar-panel",
    pageTitle: "yp-block-sidebar-15-page-title",
  }
</script>

<script lang="ts">
  const navigationIcons = new Map<string, Snippet | string>(
    Object.entries({
      Search: content5,
      "Ask AI": content6,
      Home: content7,
      Inbox: content8,
      Calendar: content9,
      Settings: content10,
      Templates: content11,
      Trash: content12,
      Help: content13,
    }),
  )

  let sidebarRef = $state<HTMLDivElement | null>(null)

  const sidebarPortalProps = $derived({ container: sidebarRef })

  let selected = $state("Project Management & Task Tracking")

  let date = $state<DateValue[]>([])

  function selectItem(event: MouseEvent & { currentTarget: HTMLElement }) {
    const selection = event.currentTarget.dataset.selection

    if (selection !== undefined) setSelected(selection)
  }

  const handleSelection = selectItem

  function setSelected(value: typeof selected) {
    selected = value
  }
</script>

{#snippet content1()}
  <GalleryVerticalEndIcon size={16} />
{/snippet}

{#snippet content2()}
  <BlockSelect aria-label="Workspace" options={sidebarWorkspaceOptions} />
{/snippet}

{#snippet content3()}
  <Heading class={styles.pageTitle}>{selected}</Heading>
{/snippet}

{#snippet content4()}
  <SidebarTrigger data-block-hover="control" />
{/snippet}

{#snippet content5()}
  <SearchIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content6()}
  <SparklesIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content7()}
  <HomeIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content8()}
  <InboxIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content9()}
  <CalendarIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content10()}
  <Settings2Icon aria-hidden="true" size={16} />
{/snippet}

{#snippet content11()}
  <BlocksIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content12()}
  <Trash2Icon aria-hidden="true" size={16} />
{/snippet}

{#snippet content13()}
  <MessageCircleQuestionIcon aria-hidden="true" size={16} />
{/snippet}

<SidebarProvider class={styles.frame}>
  <Sidebar bind:ref={sidebarRef} class={styles.panel}>
    <SidebarHeader>
      <SidebarIdentity name="Workspace" icon={content1} detail={content2} />
    </SidebarHeader><SidebarContent>
      <SidebarWorkspaceSections
        {workspaces}
        {navigationIcons}
        {selected}
        {handleSelection}
      /><SidebarNavigationGroups
        {groups}
        {navigationIcons}
        {selected}
        {handleSelection}
      />
    </SidebarContent><SidebarAccount
      {selected}
      portalProps={sidebarPortalProps}
      {handleSelection}
    /><SidebarRail />
  </Sidebar><SidebarWorkspace
    title={content3}
    trigger={content4}
    layout="document"
  /><Sidebar side="right" collapsible="none" class={styles.calendarPanel}>
    <SidebarHeader><Text>Calendar</Text></SidebarHeader><SidebarContent>
      <Calendar selectionMode="single" bind:value={date} /><SidebarCalendars />
    </SidebarContent>
  </Sidebar>
</SidebarProvider>

<style>
  :global(.yp-block-sidebar-15-frame) {
    position: relative;
    block-size: 100svh;
    min-block-size: 0;
    overflow: hidden;
    background-color: var(--background);
  }

  @media (min-width: 800px) {
    :global(.yp-block-sidebar-15-panel) {
      position: absolute;
      block-size: auto;
    }
  }

  :global(.yp-block-sidebar-15-calendar-panel) {
    display: none;
  }

  @media (min-width: 64rem) {
    :global(.yp-block-sidebar-15-calendar-panel) {
      display: flex;
    }
  }

  :global(.yp-block-sidebar-15-page-title) {
    font-size: 0.875rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }
</style>
