<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Menu } from "@ark-ui/svelte/menu"

  type Props = ComponentProps<typeof Menu.ContextTrigger>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Menu.ContextTrigger data-slot="context-menu-trigger" {...props} bind:ref />
