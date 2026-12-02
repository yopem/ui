<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Menu } from "@ark-ui/svelte/menu"

  type Props = ComponentProps<typeof Menu.TriggerItem>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Menu.TriggerItem data-slot="context-menu-sub-trigger" {...props} bind:ref />
