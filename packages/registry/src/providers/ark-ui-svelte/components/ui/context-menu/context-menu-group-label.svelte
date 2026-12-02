<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Menu } from "@ark-ui/svelte/menu"

  type Props = ComponentProps<typeof Menu.ItemGroupLabel>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Menu.ItemGroupLabel data-slot="context-menu-group-label" {...props} bind:ref />
