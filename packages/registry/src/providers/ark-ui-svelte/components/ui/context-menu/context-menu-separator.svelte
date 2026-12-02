<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Menu } from "@ark-ui/svelte/menu"

  type Props = ComponentProps<typeof Menu.Separator>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Menu.Separator data-slot="context-menu-separator" {...props} bind:ref />
