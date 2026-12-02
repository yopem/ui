<script module lang="ts">
  import BlockSelect from "./block-select.svelte"
  import SidebarIdentity from "./sidebar-identity.svelte"
  import SidebarWorkspace from "./sidebar-workspace.svelte"
  import { sidebarVersionOptions } from "./sidebar-workspace"
  import "./sidebar-workspace.css"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInput,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuText,
    SidebarProvider,
    SidebarRail,
    SidebarTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import { GalleryVerticalEnd as GalleryVerticalEndIcon } from "@lucide/svelte"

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
  ]

  const styles = {
    frame: "yp-block-sidebar-01-frame",
    panel: "yp-block-sidebar-01-panel",
    pageTitle: "yp-block-sidebar-01-page-title",
  }
</script>

<script lang="ts">
  let selected = $state("TanStack Query")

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
  <GalleryVerticalEndIcon size={16} />
{/snippet}

{#snippet content2()}
  <BlockSelect aria-label="Version" options={sidebarVersionOptions} />
{/snippet}

{#snippet content3()}
  <Heading class={styles.pageTitle}>{selected}</Heading>
{/snippet}

{#snippet content4()}
  <SidebarTrigger data-block-hover="control" />
{/snippet}

<SidebarProvider class={styles.frame}>
  <Sidebar class={styles.panel}>
    <SidebarHeader>
      <SidebarIdentity
        name="Documentation"
        icon={content1}
        detail={content2}
      /><SidebarInput
        type="search"
        aria-label="Search navigation"
        placeholder="Search the docs…"
        value={search}
        oninput={handleSearchChange}
      />
    </SidebarHeader><SidebarContent>
      {#each sections as section (section.title)}
        <SidebarGroup>
          <SidebarGroupLabel>{section.title}</SidebarGroupLabel><SidebarMenu>
            {#each section.items as label}
              {#if !label
                .toLowerCase()
                .includes(search.toLowerCase())}{:else}<SidebarMenuItem>
                  <SidebarMenuButton
                    data-block-hover="control"
                    active={selected === label}
                    data-selection={label}
                    onclick={handleSelection}
                  >
                    <SidebarMenuText>{label}</SidebarMenuText>
                  </SidebarMenuButton>
                </SidebarMenuItem>{/if}
            {/each}
          </SidebarMenu>
        </SidebarGroup>
      {/each}
    </SidebarContent><SidebarRail />
  </Sidebar><SidebarWorkspace
    title={content3}
    trigger={content4}
    trail="Build Your Application"
  />
</SidebarProvider>

<style>
  :global(.yp-block-sidebar-01-frame) {
    position: relative;
    block-size: 100svh;
    min-block-size: 0;
    overflow: hidden;
    background-color: var(--background);
  }

  @media (min-width: 800px) {
    :global(.yp-block-sidebar-01-panel) {
      position: absolute;
      block-size: auto;
    }
  }

  :global(.yp-block-sidebar-01-page-title) {
    font-size: 0.875rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }
</style>
