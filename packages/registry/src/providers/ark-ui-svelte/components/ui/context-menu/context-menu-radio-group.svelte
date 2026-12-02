<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Menu } from "@ark-ui/svelte/menu"

  type Props = ComponentProps<typeof Menu.RadioItemGroup>

  let { ref = $bindable(null), value = $bindable(), ...props }: Props = $props()
</script>

<Menu.RadioItemGroup
  data-slot="context-menu-radio-group"
  {...props}
  bind:ref
  bind:value
/>
