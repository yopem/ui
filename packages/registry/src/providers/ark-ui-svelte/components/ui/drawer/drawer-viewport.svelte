<script lang="ts">
  import { setContext, type ComponentProps } from "svelte"
  import { Drawer } from "@ark-ui/svelte/drawer"

  type Props = ComponentProps<typeof Drawer.Positioner>

  let { ref = $bindable(null), ...props }: Props = $props()

  setContext("yopem-drawer-viewport", true)
</script>

<Drawer.Positioner data-slot="drawer-viewport" {...props} bind:ref />
