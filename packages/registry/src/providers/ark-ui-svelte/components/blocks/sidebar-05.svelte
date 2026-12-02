<script module lang="ts">
  import SidebarWorkspace from "./sidebar-workspace.svelte"
  import SidebarIdentity from "./sidebar-identity.svelte"
  import { sidebarLayoutStyles } from "./sidebar-workspace"
  import "./sidebar-workspace.css"
  import {
    Collapsible,
    CollapsibleTrigger,
    CollapsiblePanel,
  } from "@registry/providers/ark-ui-svelte/components/ui/collapsible/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarHeader,
    SidebarInput,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarProvider,
    SidebarRail,
    SidebarTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import { GalleryVerticalEnd as GalleryVerticalEndIcon } from "@lucide/svelte"
  import { ChevronRight as ChevronRightIcon } from "@lucide/svelte"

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
    frame: "yp-block-sidebar-05-frame",
    panel: "yp-block-sidebar-05-panel",
    pageTitle: "yp-block-sidebar-05-page-title",
  }
</script>

<script lang="ts">
  const contentId = $props.id()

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
  <Heading id={contentId} class={styles.pageTitle}>{selected}</Heading>
{/snippet}

{#snippet content3()}
  <SidebarTrigger data-block-hover="control" />
{/snippet}

<SidebarProvider class={styles.frame}>
  <Sidebar class={styles.panel}>
    <SidebarHeader>
      <SidebarIdentity
        name="Documentation"
        detail="v1.0.0"
        icon={content1}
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
          <SidebarMenu>
            <SidebarMenuItem>
              <Collapsible defaultOpen={section.title === sections[1]?.title}>
                <CollapsibleTrigger
                  data-block-hover="control"
                  aria-label={section.title}
                  class={sidebarLayoutStyles.row}
                >
                  {section.title}<ChevronRightIcon
                    aria-hidden="true"
                    size={14}
                    class={sidebarLayoutStyles.chevron}
                  />
                </CollapsibleTrigger><CollapsiblePanel>
                  <SidebarMenuSub>
                    {#each section.items as label}
                      {#if !label
                        .toLowerCase()
                        .includes(search.toLowerCase())}{:else}<SidebarMenuSubItem>
                          <SidebarMenuSubButton
                            data-block-hover="control"
                            href={`#${contentId}`}
                            active={selected === label}
                            data-selection={label}
                            onclick={handleSelection}
                          >
                            {label}
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>{/if}
                    {/each}
                  </SidebarMenuSub>
                </CollapsiblePanel>
              </Collapsible>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      {/each}
    </SidebarContent><SidebarRail />
  </Sidebar><SidebarWorkspace
    title={content2}
    trigger={content3}
    trail="Build Your Application"
  />
</SidebarProvider>

<style>
  :global(.yp-block-sidebar-05-frame) {
    position: relative;
    block-size: 100svh;
    min-block-size: 0;
    overflow: hidden;
    background-color: var(--background);
  }

  @media (min-width: 800px) {
    :global(.yp-block-sidebar-05-panel) {
      position: absolute;
      block-size: auto;
    }
  }

  :global(.yp-block-sidebar-05-page-title) {
    font-size: 0.875rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }
</style>
