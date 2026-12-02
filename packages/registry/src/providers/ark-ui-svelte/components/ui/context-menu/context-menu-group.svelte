<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Menu } from "@ark-ui/svelte/menu"

  type Props = ComponentProps<typeof Menu.ItemGroup>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Menu.ItemGroup data-slot="context-menu-group" {...props} bind:ref />
