<script module lang="ts">
  import { sidebarLayoutStyles } from "./sidebar-workspace"
  import "./sidebar-workspace.css"
  import {
    Collapsible,
    CollapsibleTrigger,
    CollapsiblePanel,
  } from "@registry/providers/ark-ui-svelte/components/ui/collapsible/index"
  import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuText,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import {
    ChevronRight as ChevronRightIcon,
    File as FileIcon,
    Folder as FolderIcon,
  } from "@lucide/svelte"

  interface Entry {
    name: string
    children?: Entry[]
  }
</script>

<script lang="ts">
  import Files from "./files.svelte"

  let {
    entries,
    path,
    selected,
    select,
  }: {
    entries: readonly Entry[]
    path: string
    selected: string
    select: (path: string) => void
  } = $props()

  function fileSelection(event: MouseEvent & { currentTarget: HTMLElement }) {
    const file = event.currentTarget.dataset.file

    if (file !== undefined) select(file)
  }

  const handleFileSelection = fileSelection
</script>

<SidebarMenu>
  {#each entries as entry (entry.name)}
    {#if entry.children}
      {@const folder = entry.name}
      <SidebarMenuItem>
        <Collapsible defaultOpen={folder === "components" || folder === "ui"}>
          <CollapsibleTrigger
            data-block-hover="control"
            class={sidebarLayoutStyles.row}
          >
            <FolderIcon aria-hidden="true" size={16} />
            {folder}
            <ChevronRightIcon
              aria-hidden="true"
              size={14}
              class={sidebarLayoutStyles.chevron}
            />
          </CollapsibleTrigger>
          <CollapsiblePanel>
            <Files
              entries={entry.children}
              path={`${path}${folder}/`}
              {selected}
              {select}
            />
          </CollapsiblePanel>
        </Collapsible>
      </SidebarMenuItem>
    {:else}
      {@const file = path + entry.name}
      <SidebarMenuItem>
        <SidebarMenuButton
          data-block-hover="control"
          active={selected === file}
          data-file={file}
          onclick={handleFileSelection}
        >
          <FileIcon aria-hidden="true" size={16} />
          <SidebarMenuText>{entry.name}</SidebarMenuText>
        </SidebarMenuButton>
      </SidebarMenuItem>
    {/if}
  {/each}
</SidebarMenu>
