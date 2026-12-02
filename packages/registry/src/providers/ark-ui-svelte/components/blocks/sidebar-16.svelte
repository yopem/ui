<script module lang="ts">
  import type { Snippet } from "svelte"
  import { HStack } from "@registry/providers/ark-ui-svelte/components/ui/hstack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarInput,
    SidebarProvider,
    SidebarRail,
    SidebarTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import { Command as CommandIcon } from "@lucide/svelte"
  import {
    BookOpen as BookOpenIcon,
    Bot as BotIcon,
    Frame as FrameIcon,
    LifeBuoy as LifeBuoyIcon,
    Map as MapIcon,
    ChartPie as PieChartIcon,
    Send as SendIcon,
    Settings2 as Settings2Icon,
    SquareTerminal as SquareTerminalIcon,
  } from "@lucide/svelte"
  import SidebarAccount from "./sidebar-account.svelte"
  import SidebarCollapsibleSections from "./sidebar-collapsible-sections.svelte"
  import SidebarNavigationGroups from "./sidebar-navigation-groups.svelte"
  import SidebarWorkspace from "./sidebar-workspace.svelte"
  import SidebarIdentity from "./sidebar-identity.svelte"

  const sections = [
    { title: "Playground", items: ["History", "Starred", "Settings"] },
    { title: "Models", items: ["Genesis", "Explorer", "Quantum"] },
    {
      title: "Documentation",
      items: ["Introduction", "Get Started", "Tutorials", "Changelog"],
    },
    { title: "Settings", items: ["General", "Team", "Billing", "Limits"] },
  ]

  const groups = [
    {
      title: "Projects",
      items: ["Design Engineering", "Sales & Marketing", "Travel"],
    },
    { title: "Support", items: ["Support", "Feedback"] },
  ]

  const styles = {
    row: "yp-block-sidebar-16-row",
    frame: "yp-block-sidebar-16-frame",
    panel: "yp-block-sidebar-16-panel",
    pageTitle: "yp-block-sidebar-16-page-title",
    trail: "yp-block-sidebar-16-trail",
    search: "yp-block-sidebar-16-search",
    header: "yp-block-sidebar-16-header",
  }
</script>

<script lang="ts">
  const navigationIcons = new Map<string, Snippet | string>(
    Object.entries({
      Playground: content2,
      Models: content3,
      Documentation: content4,
      Settings: content5,
      Support: content6,
      Feedback: content7,
      "Design Engineering": content8,
      "Sales & Marketing": content9,
      Travel: content10,
    }),
  )

  let sidebarRef = $state<HTMLDivElement | null>(null)

  const sidebarPortalProps = $derived({ container: sidebarRef })

  const contentId = $props.id()

  let selected = $state("Data Fetching")

  let search = $state("")

  function searchChange(event: Event & { currentTarget: HTMLInputElement }) {
    setSearch(event.currentTarget.value)
  }

  const handleSearchChange = searchChange

  function selectItem(event: MouseEvent & { currentTarget: HTMLElement }) {
    const selection = event.currentTarget.dataset.selection

    if (selection !== undefined) setSelected(selection)
  }

  const handleSelection = selectItem

  function setSelected(value: typeof selected) {
    selected = value
  }

  function setSearch(value: typeof search) {
    search = value
  }
</script>

{#snippet content1()}
  <CommandIcon size={16} />
{/snippet}

{#snippet content2()}
  <SquareTerminalIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content3()}
  <BotIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content4()}
  <BookOpenIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content5()}
  <Settings2Icon aria-hidden="true" size={16} />
{/snippet}

{#snippet content6()}
  <LifeBuoyIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content7()}
  <SendIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content8()}
  <FrameIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content9()}
  <PieChartIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content10()}
  <MapIcon aria-hidden="true" size={16} />
{/snippet}

<SidebarProvider class={styles.frame}>
  <section aria-label="Site header" class={styles.header}>
    <SidebarTrigger data-block-hover="control" /><Text class={styles.trail}>
      Build Your Application /
    </Text><Heading id={contentId} class={styles.pageTitle}>
      {selected}
    </Heading><SidebarInput
      class={styles.search}
      type="search"
      aria-label="Search navigation"
      placeholder="Type to search…"
      value={search}
      oninput={handleSearchChange}
    />
  </section>
  <HStack class={styles.row}>
    <Sidebar bind:ref={sidebarRef} variant="inset" class={styles.panel}>
      <SidebarHeader>
        <SidebarIdentity name="Acme Inc." detail="Enterprise" icon={content1} />
      </SidebarHeader><SidebarContent>
        <SidebarCollapsibleSections
          {sections}
          {navigationIcons}
          {selected}
          {handleSelection}
          {contentId}
          {search}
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
    </Sidebar><SidebarWorkspace inset />
  </HStack>
</SidebarProvider>

<style>
  :global(.yp-block-sidebar-16-row) {
    min-block-size: 0;
    position: relative;
    align-items: stretch;
    flex-grow: 1;
    gap: 0;
  }

  :global(.yp-block-sidebar-16-frame) {
    flex-direction: column;
    position: relative;
    block-size: 100svh;
    min-block-size: 0;
    overflow: hidden;
    background-color: var(--background);
  }

  @media (min-width: 800px) {
    :global(.yp-block-sidebar-16-panel) {
      position: absolute;
      block-size: auto;
    }
  }

  :global(.yp-block-sidebar-16-page-title) {
    font-size: 0.875rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }

  :global(.yp-block-sidebar-16-trail) {
    white-space: nowrap;
    display: none;
    font-size: 0.875rem;
  }

  @media (min-width: 640px) {
    :global(.yp-block-sidebar-16-trail) {
      display: block;
    }
  }

  :global(.yp-block-sidebar-16-search) {
    margin-inline-start: auto;
    max-inline-size: 18rem;
  }

  :global(.yp-block-sidebar-16-header) {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-block-size: 3.5rem;
    padding-inline: 1rem;
    border-block-end: 1px solid var(--border);
    flex-shrink: 0;
    position: sticky;
    top: 0;
    z-index: 1;
    background-color: var(--background);
  }
</style>
