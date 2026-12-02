<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Drawer } from "@ark-ui/svelte/drawer"

  type Props = ComponentProps<typeof Drawer.Trigger>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Drawer.Trigger data-slot="drawer-menu-trigger" {...props} bind:ref />
