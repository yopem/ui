<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Drawer } from "@ark-ui/svelte/drawer"

  type Props = ComponentProps<typeof Drawer.Description>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Drawer.Description data-slot="drawer-description" {...props} bind:ref />
