<script module lang="ts">
  import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuItem,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import SidebarMenuLinks from "./sidebar-menu-links.svelte"

  interface SidebarSection {
    title: string
    items: string[]
  }

  interface SidebarSelection {
    selected: string
    handleSelection: (
      event: MouseEvent & { currentTarget: HTMLElement },
    ) => void
  }
</script>

<script lang="ts">
  let {
    sections,
    contentId,
    selected,
    handleSelection,
  }: SidebarSelection & { sections: SidebarSection[]; contentId: string } =
    $props()
</script>

{#each sections as section (section.title)}
  <SidebarGroup>
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarGroupLabel>{section.title}</SidebarGroupLabel><SidebarMenuLinks
          items={section.items}
          {contentId}
          {selected}
          {handleSelection}
        />
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarGroup>
{/each}
