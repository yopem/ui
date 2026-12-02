<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Menu } from "@ark-ui/svelte/menu"

  type Props = ComponentProps<typeof Menu.RadioItem>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<Menu.RadioItem
  data-slot="context-menu-radio-item"
  {...props}
  bind:ref
  {asChild}
>
  {#if !asChild}
    <Menu.ItemText>{@render children?.()}</Menu.ItemText>
    <Menu.ItemIndicator aria-hidden="true">✓</Menu.ItemIndicator>
  {/if}
</Menu.RadioItem>
