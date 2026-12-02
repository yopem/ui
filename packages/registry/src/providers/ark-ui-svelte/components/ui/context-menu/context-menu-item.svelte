<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Menu } from "@ark-ui/svelte/menu"

  type Props = ComponentProps<typeof Menu.Item>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<Menu.Item data-slot="context-menu-item" {...props} bind:ref {asChild}>
  {#if !asChild}
    <Menu.ItemText>{@render children?.()}</Menu.ItemText>
  {/if}
</Menu.Item>
