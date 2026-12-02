<script module lang="ts">
  import type { Snippet } from "svelte"
  import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuText,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import { FileText as FileTextIcon } from "@lucide/svelte"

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
    navigationIcons,
    selected,
    handleSelection,
  }: SidebarSelection & {
    items: string[]
    navigationIcons: ReadonlyMap<string, Snippet | string>
  } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

<SidebarMenu>
  {#each items as label (label)}
    <SidebarMenuItem>
      <SidebarMenuButton
        data-block-hover="control"
        active={label === selected}
        data-selection={label}
        onclick={handleSelection}
      >
        {#if navigationIcons.get(label) != null}{@render showContent(
            navigationIcons.get(label),
          )}{:else}<FileTextIcon
            aria-hidden="true"
            size={16}
          />{/if}<SidebarMenuText>{label}</SidebarMenuText>
      </SidebarMenuButton>
    </SidebarMenuItem>
  {/each}
</SidebarMenu>
