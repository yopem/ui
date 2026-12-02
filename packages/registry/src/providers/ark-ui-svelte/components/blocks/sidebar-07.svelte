<script module lang="ts">
  import type { Snippet } from "svelte"
  import BlockSelect from "./block-select.svelte"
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
    BookOpen as BookOpenIcon,
    Bot as BotIcon,
    Frame as FrameIcon,
    Map as MapIcon,
    ChartPie as PieChartIcon,
    Settings2 as Settings2Icon,
    SquareTerminal as SquareTerminalIcon,
  } from "@lucide/svelte"
  import SidebarAccount from "./sidebar-account.svelte"
  import SidebarCollapsibleSections from "./sidebar-collapsible-sections.svelte"
  import SidebarNavigationGroups from "./sidebar-navigation-groups.svelte"
  import SidebarIdentity from "./sidebar-identity.svelte"
  import SidebarWorkspace from "./sidebar-workspace.svelte"
  import { sidebarWorkspaceOptions } from "./sidebar-workspace"
  import "./sidebar-workspace.css"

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
  ]

  const styles = {
    frame: "yp-block-sidebar-07-frame",
    panel: "yp-block-sidebar-07-panel",
    pageTitle: "yp-block-sidebar-07-page-title",
  }
</script>

<script lang="ts">
  const navigationIcons = new Map<string, Snippet | string>(
    Object.entries({
      Playground: content5,
      Models: content6,
      Documentation: content7,
      Settings: content8,
      "Design Engineering": content9,
      "Sales & Marketing": content10,
      Travel: content11,
    }),
  )

  let sidebarRef = $state<HTMLDivElement | null>(null)

  const sidebarPortalProps = $derived({ container: sidebarRef })

  const contentId = $props.id()

  let selected = $state("Data Fetching")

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
  <Heading id={contentId} class={styles.pageTitle}>{selected}</Heading>
{/snippet}

{#snippet content4()}
  <SidebarTrigger data-block-hover="control" />
{/snippet}

{#snippet content5()}
  <SquareTerminalIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content6()}
  <BotIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content7()}
  <BookOpenIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content8()}
  <Settings2Icon aria-hidden="true" size={16} />
{/snippet}

{#snippet content9()}
  <FrameIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content10()}
  <PieChartIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content11()}
  <MapIcon aria-hidden="true" size={16} />
{/snippet}

<SidebarProvider class={styles.frame}>
  <Sidebar bind:ref={sidebarRef} collapsible="icon" class={styles.panel}>
    <SidebarHeader>
      <SidebarIdentity name="Acme Inc." icon={content1} detail={content2} />
    </SidebarHeader><SidebarContent>
      <SidebarCollapsibleSections
        {sections}
        {navigationIcons}
        {selected}
        {handleSelection}
        {contentId}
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
    trail="Build Your Application"
  />
</SidebarProvider>

<style>
  :global(.yp-block-sidebar-07-frame) {
    position: relative;
    block-size: 100svh;
    min-block-size: 0;
    overflow: hidden;
    background-color: var(--background);
  }

  @media (min-width: 800px) {
    :global(.yp-block-sidebar-07-panel) {
      position: absolute;
      block-size: auto;
    }
  }

  :global(.yp-block-sidebar-07-page-title) {
    font-size: 0.875rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }
</style>
