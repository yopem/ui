<script module lang="ts">
  import { Portal } from "@ark-ui/svelte/portal"
  import {
    Menu,
    MenuTrigger,
    MenuPopup,
    MenuRadioGroup,
    MenuRadioItem,
  } from "@registry/providers/ark-ui-svelte/components/ui/menu/index"
  import { SidebarFooter } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import { sidebarLayoutStyles } from "./sidebar-workspace"
  import "./sidebar-workspace.css"

  const accountPages = ["Profile", "Preferences"]
</script>

<script lang="ts">
  let {
    selected,
    handleSelection,
    portalProps,
  }: {
    selected: string
    handleSelection: (
      event: MouseEvent & { currentTarget: HTMLElement },
    ) => void
    portalProps: { container: HTMLElement | null }
  } = $props()
</script>

<SidebarFooter>
  <Menu>
    <MenuTrigger data-block-hover="control" class={sidebarLayoutStyles.row}>
      Account
    </MenuTrigger>
    <Portal container={portalProps.container ?? undefined}>
      <MenuPopup>
        <MenuRadioGroup value={selected}>
          {#each accountPages as label (label)}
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
</SidebarFooter>
