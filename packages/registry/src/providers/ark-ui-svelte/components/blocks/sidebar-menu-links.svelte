<script module lang="ts">
  import {
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"

  interface SidebarSelection {
    selected: string
    handleSelection: (
      event: MouseEvent & { currentTarget: HTMLElement },
    ) => void
  }
</script>

<script lang="ts">
  let {
    items,
    contentId,
    selected,
    handleSelection,
    search,
  }: SidebarSelection & {
    items: string[]
    contentId: string
    search?: string
  } = $props()

  const query = $derived(search?.toLowerCase())

  const matches = $derived(
    query
      ? items.filter((label) => label.toLowerCase().includes(query))
      : items,
  )
</script>

<SidebarMenuSub>
  {#each matches as label (label)}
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
