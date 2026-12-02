<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Menu } from "@ark-ui/svelte/menu"
  import { Portal } from "@ark-ui/svelte/portal"
  import { useTheme as getTheme } from "@registry/providers/ark-ui-svelte/theme/theme-context"
  import { isTheme } from "@registry/providers/ark-ui-svelte/theme/theme"

  let {
    children,
    ref = $bindable(null),
    ...props
  }: ComponentProps<typeof Menu.Trigger> = $props()

  const theme = getTheme()
</script>

<Menu.Root>
  <Menu.Trigger
    data-slot="theme-switcher"
    aria-label="Change theme"
    {...props}
    bind:ref
  >
    {#if children}{@render children()}{:else}Theme{/if}
  </Menu.Trigger>
  <Portal>
    <Menu.Positioner data-slot="menu-popup-positioner">
      <Menu.Content data-slot="menu-popup">
        <Menu.RadioItemGroup
          value={theme.theme}
          onValueChange={(details) => {
            if (isTheme(details.value)) theme.setTheme(details.value)
          }}
        >
          <Menu.RadioItem data-slot="menu-radio-item" value="light">
            Light
          </Menu.RadioItem>
          <Menu.RadioItem data-slot="menu-radio-item" value="dark">
            Dark
          </Menu.RadioItem>
          <Menu.RadioItem data-slot="menu-radio-item" value="system">
            System
          </Menu.RadioItem>
        </Menu.RadioItemGroup>
      </Menu.Content>
    </Menu.Positioner>
  </Portal>
</Menu.Root>
