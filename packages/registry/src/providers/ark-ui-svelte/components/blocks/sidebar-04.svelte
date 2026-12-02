<script module lang="ts">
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
  import SidebarDocumentationSections from "./sidebar-documentation-sections.svelte"
  import SidebarWorkspace from "./sidebar-workspace.svelte"
  import SidebarIdentity from "./sidebar-identity.svelte"

  const sections = [
    { title: "Getting Started", items: ["Installation", "Project Structure"] },
    {
      title: "Build Your Application",
      items: [
        "TanStack Router",
        "TanStack Query",
        "TanStack Start",
        "Query Invalidation",
        "TanStack Table",
        "TanStack Virtual",
        "TanStack Form",
        "Testing",
        "Authentication",
        "Deploying",
        "Upgrading",
        "Examples",
      ],
    },
    {
      title: "API Reference",
      items: [
        "Components",
        "File Conventions",
        "Functions",
        "Router Options",
        "CLI",
        "Server Functions",
      ],
    },
    {
      title: "Architecture",
      items: [
        "Accessibility",
        "Route Preloading",
        "File-Based Routing",
        "Supported Browsers",
        "TanStack Devtools",
      ],
    },
    { title: "Community", items: ["Contribution Guide"] },
  ]

  const styles = {
    frame: "yp-block-sidebar-04-frame",
    panel: "yp-block-sidebar-04-panel",
    pageTitle: "yp-block-sidebar-04-page-title",
  }
</script>

<script lang="ts">
  const contentId = $props.id()

  let selected = $state("TanStack Query")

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
  <Heading id={contentId} class={styles.pageTitle}>{selected}</Heading>
{/snippet}

{#snippet content3()}
  <SidebarTrigger data-block-hover="control" />
{/snippet}

<SidebarProvider class={styles.frame}>
  <Sidebar variant="floating" class={styles.panel}>
    <SidebarHeader>
      <SidebarIdentity name="Documentation" detail="v1.0.0" icon={content1} />
    </SidebarHeader><SidebarContent>
      <SidebarDocumentationSections
        {sections}
        {contentId}
        {selected}
        {handleSelection}
      />
    </SidebarContent><SidebarRail />
  </Sidebar><SidebarWorkspace
    title={content2}
    trigger={content3}
    trail="Build Your Application"
  />
</SidebarProvider>

<style>
  :global(.yp-block-sidebar-04-frame) {
    --sidebar-width: 19rem;
    position: relative;
    block-size: 100svh;
    min-block-size: 0;
    overflow: hidden;
    background-color: var(--background);
  }

  @media (min-width: 800px) {
    :global(.yp-block-sidebar-04-panel) {
      position: absolute;
      block-size: auto;
    }
  }

  :global(.yp-block-sidebar-04-page-title) {
    font-size: 0.875rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }
</style>
