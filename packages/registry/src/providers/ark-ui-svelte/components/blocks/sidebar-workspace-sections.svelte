<script module lang="ts">
  import type { Snippet } from "svelte"
  import {
    Collapsible,
    CollapsiblePanel,
    CollapsibleTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/collapsible/index"
  import {
    SidebarGroup,
    SidebarGroupLabel,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import { ChevronRight as ChevronRightIcon } from "@lucide/svelte"
  import SidebarNavigationItems from "./sidebar-navigation-items.svelte"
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
    workspaces,
    navigationIcons,
    selected,
    handleSelection,
  }: SidebarSelection & { workspaces: { name: string; pages: string[] }[] } =
    $props()
</script>

<SidebarGroup>
  <SidebarGroupLabel>
    Workspaces
  </SidebarGroupLabel>{#each workspaces as workspace (workspace.name)}
    <Collapsible>
      <CollapsibleTrigger
        data-block-hover="control"
        class={sidebarLayoutStyles.row}
      >
        {workspace.name}<ChevronRightIcon
          aria-hidden="true"
          size={14}
          class={sidebarLayoutStyles.chevron}
        />
      </CollapsibleTrigger><CollapsiblePanel>
        <SidebarNavigationItems
          items={workspace.pages}
          {navigationIcons}
          {selected}
          {handleSelection}
        />
      </CollapsiblePanel>
    </Collapsible>
  {/each}
</SidebarGroup>
