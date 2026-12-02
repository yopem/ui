<script module lang="ts">
  import type { Snippet, ComponentProps } from "svelte"
  import BlockSelect from "./block-select.svelte"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import {
    Popover,
    PopoverTrigger,
    PopoverPopup,
  } from "@registry/providers/ark-ui-svelte/components/ui/popover/index"
  import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarRail,
    SidebarTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import { GalleryVerticalEnd as GalleryVerticalEndIcon } from "@lucide/svelte"
  import { Ellipsis as EllipsisIcon } from "@lucide/svelte"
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
    frame: "yp-block-sidebar-10-frame",
    panel: "yp-block-sidebar-10-panel",
    pageTitle: "yp-block-sidebar-10-page-title",
  }
</script>

<script lang="ts">
  const navigationIcons = new Map<string, Snippet | string>(
    Object.entries({
      Search: content6,
      "Ask AI": content7,
      Home: content8,
      Inbox: content9,
      Calendar: content10,
      Settings: content11,
      Templates: content12,
      Trash: content13,
      Help: content14,
    }),
  )

  let {
    defaultOpen = true,
    popupProps,
  }: {
    defaultOpen?: boolean
    popupProps?: ComponentProps<typeof PopoverPopup>
  } = $props()

  let selected = $state("Project Management & Task Tracking")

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
  <Popover {defaultOpen}>
    <PopoverTrigger data-block-hover="control" aria-label="Page actions">
      <EllipsisIcon aria-hidden="true" size={18} />
    </PopoverTrigger><PopoverPopup {...popupProps}>
      <Sidebar collapsible="none">
        <SidebarContent>
          <SidebarMenu>
            {#each ["Customize Page", "Turn into wiki", "Copy Link", "Duplicate", "Move to", "Move to Trash", "Undo", "View analytics", "Version History", "Show delete pages", "Notifications", "Import", "Export"] as action (action)}
              <SidebarMenuItem>
                <SidebarMenuButton
                  data-block-hover="control"
                  data-selection={action}
                  onclick={handleSelection}
                >
                  {action}
                </SidebarMenuButton>
              </SidebarMenuItem>
            {/each}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
    </PopoverPopup>
  </Popover>
{/snippet}

{#snippet content6()}
  <SearchIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content7()}
  <SparklesIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content8()}
  <HomeIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content9()}
  <InboxIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content10()}
  <CalendarIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content11()}
  <Settings2Icon aria-hidden="true" size={16} />
{/snippet}

{#snippet content12()}
  <BlocksIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content13()}
  <Trash2Icon aria-hidden="true" size={16} />
{/snippet}

{#snippet content14()}
  <MessageCircleQuestionIcon aria-hidden="true" size={16} />
{/snippet}

<SidebarProvider class={styles.frame}>
  <Sidebar class={styles.panel}>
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
    </SidebarContent><SidebarRail />
  </Sidebar><SidebarWorkspace
    title={content3}
    trigger={content4}
    layout="document"
    actions={content5}
  />
</SidebarProvider>

<style>
  :global(.yp-block-sidebar-10-frame) {
    position: relative;
    block-size: 100svh;
    min-block-size: 0;
    overflow: hidden;
    background-color: var(--background);
  }

  @media (min-width: 800px) {
    :global(.yp-block-sidebar-10-panel) {
      position: absolute;
      block-size: auto;
    }
  }

  :global(.yp-block-sidebar-10-page-title) {
    font-size: 0.875rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }
</style>
