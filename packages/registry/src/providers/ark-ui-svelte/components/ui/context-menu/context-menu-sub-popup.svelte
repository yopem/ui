<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Portal } from "@ark-ui/svelte/portal"
  import { Menu } from "@ark-ui/svelte/menu"

  type Props = ComponentProps<typeof Menu.Content> & { portalled?: boolean }

  let { ref = $bindable(null), portalled = true, ...props }: Props = $props()
</script>

<Portal disabled={!portalled}>
  <Menu.Positioner data-slot="context-menu-sub-popup-positioner">
    <Menu.Content data-slot="context-menu-sub-popup" {...props} bind:ref />
  </Menu.Positioner>
</Portal>
