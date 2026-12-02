<script module lang="ts">
  import type { Snippet } from "svelte"
  import {
    SidebarGroup,
    SidebarGroupLabel,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import SidebarNavigationItems from "./sidebar-navigation-items.svelte"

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
    groups,
    navigationIcons,
    selected,
    handleSelection,
  }: SidebarSelection & {
    groups: SidebarSection[]
    navigationIcons: ReadonlyMap<string, Snippet | string>
  } = $props()
</script>

{#each groups as group (group.title)}
  <SidebarGroup>
    <SidebarGroupLabel>{group.title}</SidebarGroupLabel><SidebarNavigationItems
      items={group.items}
      {navigationIcons}
      {selected}
      {handleSelection}
    />
  </SidebarGroup>
{/each}
