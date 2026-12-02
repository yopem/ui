<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Menu } from "@ark-ui/svelte/menu"

  type Props = ComponentProps<typeof Menu.Trigger>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Menu.Trigger data-slot="menu-trigger" {...props} bind:ref />
