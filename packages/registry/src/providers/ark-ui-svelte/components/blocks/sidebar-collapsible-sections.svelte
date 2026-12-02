<script module lang="ts">
  import type { Snippet } from "svelte"
  import {
    Collapsible,
    CollapsiblePanel,
    CollapsibleTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/collapsible/index"
  import {
    SidebarGroup,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuText,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import {
    ChevronRight as ChevronRightIcon,
    FileText as FileTextIcon,
  } from "@lucide/svelte"
  import SidebarMenuLinks from "./sidebar-menu-links.svelte"
  import { sidebarLayoutStyles } from "./sidebar-workspace"
  import "./sidebar-workspace.css"

  interface SidebarSelection {
    selected: string
    handleSelection: (
      event: MouseEvent & { currentTarget: HTMLElement },
    ) => void
    navigationIcons: ReadonlyMap<string, Snippet | string>
  }
</script>

<script lang="ts">
  let {
    sections,
    navigationIcons,
    selected,
    handleSelection,
    contentId,
    search,
  }: SidebarSelection & {
    sections: { title: string; items: string[] }[]
    contentId: string
    search?: string
  } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

{#each sections as section (section.title)}
  <SidebarGroup>
    <SidebarMenu>
      <SidebarMenuItem>
        <Collapsible defaultOpen={section.title === sections[0]?.title}>
          <CollapsibleTrigger
            data-block-hover="control"
            aria-label={section.title}
            class={sidebarLayoutStyles.row}
          >
            {#if navigationIcons.get(section.title) != null}{@render showContent(
                navigationIcons.get(section.title),
              )}{:else}<FileTextIcon
                aria-hidden="true"
                size={16}
              />{/if}<SidebarMenuText>
              {section.title}
            </SidebarMenuText><ChevronRightIcon
              aria-hidden="true"
              size={14}
              class={sidebarLayoutStyles.chevron}
            />
          </CollapsibleTrigger><CollapsiblePanel>
            <SidebarMenuLinks
              items={section.items}
              {search}
              {contentId}
              {selected}
              {handleSelection}
            />
          </CollapsiblePanel>
        </Collapsible>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarGroup>
{/each}
