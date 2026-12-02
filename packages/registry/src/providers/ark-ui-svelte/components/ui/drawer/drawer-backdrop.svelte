<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Drawer } from "@ark-ui/svelte/drawer"

  type Props = ComponentProps<typeof Drawer.Backdrop>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Drawer.Backdrop data-slot="drawer-backdrop" {...props} bind:ref />
