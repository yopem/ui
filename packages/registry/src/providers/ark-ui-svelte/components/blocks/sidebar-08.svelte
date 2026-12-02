<script module lang="ts">
  import type { Snippet } from "svelte"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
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
    frame: "yp-block-sidebar-08-frame",
    panel: "yp-block-sidebar-08-panel",
    pageTitle: "yp-block-sidebar-08-page-title",
  }
</script>

<script lang="ts">
  const navigationIcons = new Map<string, Snippet | string>(
    Object.entries({
      Playground: content4,
      Models: content5,
      Documentation: content6,
      Settings: content7,
      Support: content8,
      Feedback: content9,
      "Design Engineering": content10,
      "Sales & Marketing": content11,
      Travel: content12,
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
  <CommandIcon size={16} />
{/snippet}

{#snippet content2()}
  <Heading id={contentId} class={styles.pageTitle}>{selected}</Heading>
{/snippet}

{#snippet content3()}
  <SidebarTrigger data-block-hover="control" />
{/snippet}

{#snippet content4()}
  <SquareTerminalIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content5()}
  <BotIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content6()}
  <BookOpenIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content7()}
  <Settings2Icon aria-hidden="true" size={16} />
{/snippet}

{#snippet content8()}
  <LifeBuoyIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content9()}
  <SendIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content10()}
  <FrameIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content11()}
  <PieChartIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content12()}
  <MapIcon aria-hidden="true" size={16} />
{/snippet}

<SidebarProvider class={styles.frame}>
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
    title={content2}
    trigger={content3}
    trail="Build Your Application"
    inset
  />
</SidebarProvider>

<style>
  :global(.yp-block-sidebar-08-frame) {
    position: relative;
    block-size: 100svh;
    min-block-size: 0;
    overflow: hidden;
    background-color: var(--background);
  }

  @media (min-width: 800px) {
    :global(.yp-block-sidebar-08-panel) {
      position: absolute;
      block-size: auto;
    }
  }

  :global(.yp-block-sidebar-08-page-title) {
    font-size: 0.875rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }
</style>
