<script module lang="ts">
  import { Portal } from "@ark-ui/svelte/portal"
  import SidebarWorkspace from "./sidebar-workspace.svelte"
  import SidebarIdentity from "./sidebar-identity.svelte"
  import { sidebarLayoutStyles } from "./sidebar-workspace"
  import "./sidebar-workspace.css"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Input } from "@registry/providers/ark-ui-svelte/components/ui/input/index"
  import {
    Menu,
    MenuTrigger,
    MenuPopup,
    MenuRadioGroup,
    MenuRadioItem,
  } from "@registry/providers/ark-ui-svelte/components/ui/menu/index"
  import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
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

  function preventSubscribeNavigation(event: SubmitEvent) {
    event.preventDefault()
  }

  const styles = {
    frame: "yp-block-sidebar-06-frame",
    panel: "yp-block-sidebar-06-panel",
    pageTitle: "yp-block-sidebar-06-page-title",
  }
</script>

<script lang="ts">
  let sidebarRef = $state<HTMLDivElement | null>(null)

  const sidebarPortalProps = $derived({ container: sidebarRef })

  let selected = $state("TanStack Query")

  const handleSelection = (
    event: MouseEvent & { currentTarget: HTMLElement },
  ) => {
    const selection = event.currentTarget.dataset.selection

    if (selection !== undefined) setSelected(selection)
  }

  function setSelected(value: typeof selected) {
    selected = value
  }
</script>

{#snippet content1()}
  <GalleryVerticalEndIcon size={16} />
{/snippet}

{#snippet content2()}
  <Heading class={styles.pageTitle}>{selected}</Heading>
{/snippet}

{#snippet content3()}
  <SidebarTrigger data-block-hover="control" />
{/snippet}

<SidebarProvider class={styles.frame}>
  <Sidebar bind:ref={sidebarRef} class={styles.panel}>
    <SidebarHeader>
      <SidebarIdentity name="Documentation" detail="v1.0.0" icon={content1} />
    </SidebarHeader><SidebarContent>
      {#each sections as section (section.title)}
        <SidebarGroup>
          <Menu>
            <MenuTrigger
              data-block-hover="control"
              class={sidebarLayoutStyles.row}
            >
              {section.title}
            </MenuTrigger><Portal
              container={sidebarPortalProps.container ?? undefined}
            >
              <MenuPopup>
                <MenuRadioGroup value={selected}>
                  {#each section.items as label (label)}
                    <MenuRadioItem
                      value={label}
                      data-selection={label}
                      onclick={handleSelection}
                    >
                      {label}
                    </MenuRadioItem>
                  {/each}
                </MenuRadioGroup>
              </MenuPopup>
            </Portal>
          </Menu>
        </SidebarGroup>
      {/each}
    </SidebarContent><SidebarFooter>
      <form onsubmit={preventSubscribeNavigation}>
        <Text>Subscribe to updates</Text><Input
          type="email"
          aria-label="Email"
          required
        /><Button data-block-hover="control" type="submit">Subscribe</Button>
      </form>
    </SidebarFooter><SidebarRail />
  </Sidebar><SidebarWorkspace
    title={content2}
    trigger={content3}
    trail="Build Your Application"
  />
</SidebarProvider>

<style>
  :global(.yp-block-sidebar-06-frame) {
    position: relative;
    block-size: 100svh;
    min-block-size: 0;
    overflow: hidden;
    background-color: var(--background);
  }

  @media (min-width: 800px) {
    :global(.yp-block-sidebar-06-panel) {
      position: absolute;
      block-size: auto;
    }
  }

  :global(.yp-block-sidebar-06-page-title) {
    font-size: 0.875rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }
</style>
