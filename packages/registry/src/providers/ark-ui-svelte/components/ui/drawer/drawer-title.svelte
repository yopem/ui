<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Drawer } from "@ark-ui/svelte/drawer"

  type Props = ComponentProps<typeof Drawer.Title>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Drawer.Title data-slot="drawer-title" {...props} bind:ref />
