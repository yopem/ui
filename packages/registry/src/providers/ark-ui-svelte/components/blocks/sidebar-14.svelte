<script module lang="ts">
  import SidebarWorkspace from "./sidebar-workspace.svelte"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarProvider,
    SidebarRail,
    SidebarTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"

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
    frame: "yp-block-sidebar-14-frame",
    panel: "yp-block-sidebar-14-panel",
    pageTitle: "yp-block-sidebar-14-page-title",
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
  <Heading class={styles.pageTitle}>{selected}</Heading>
{/snippet}

{#snippet content2()}
  <SidebarTrigger data-block-hover="control" />
{/snippet}

<SidebarProvider class={styles.frame}>
  <SidebarWorkspace
    title={content1}
    actions={content2}
    trail="Build Your Application"
  /><Sidebar side="right" class={styles.panel}>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Table of Contents</SidebarGroupLabel><SidebarMenu>
          {#each sections as section (section.title)}
            <SidebarMenuItem>
              <SidebarMenuButton
                data-block-hover="control"
                data-selection={section.title}
                onclick={handleSelection}
              >
                {section.title}
              </SidebarMenuButton><SidebarMenuSub>
                {#each section.items as label (label)}
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      data-block-hover="control"
                      href={`#${contentId}`}
                      active={selected === label}
                      data-selection={label}
                      onclick={handleSelection}
                    >
                      {label}
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                {/each}
              </SidebarMenuSub>
            </SidebarMenuItem>
          {/each}
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent><SidebarRail />
  </Sidebar>
</SidebarProvider>

<style>
  :global(.yp-block-sidebar-14-frame) {
    position: relative;
    block-size: 100svh;
    min-block-size: 0;
    overflow: hidden;
    background-color: var(--background);
  }

  @media (min-width: 800px) {
    :global(.yp-block-sidebar-14-panel) {
      position: absolute;
      block-size: auto;
    }
  }

  :global(.yp-block-sidebar-14-page-title) {
    font-size: 0.875rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }
</style>
