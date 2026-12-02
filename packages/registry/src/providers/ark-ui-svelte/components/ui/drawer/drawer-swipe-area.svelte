<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Drawer } from "@ark-ui/svelte/drawer"

  type Props = ComponentProps<typeof Drawer.SwipeArea>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Drawer.SwipeArea data-slot="drawer-swipe-area" {...props} bind:ref />
