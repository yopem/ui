<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Menu } from "@ark-ui/svelte/menu"

  type Props = ComponentProps<typeof Menu.CheckboxItem>

  let {
    ref = $bindable(null),
    checked = $bindable(),
    children,
    asChild,
    ...props
  }: Props = $props()
</script>

<Menu.CheckboxItem
  data-slot="context-menu-checkbox-item"
  {...props}
  bind:ref
  bind:checked
  {asChild}
>
  {#if !asChild}
    <Menu.ItemText>{@render children?.()}</Menu.ItemText>
    <Menu.ItemIndicator aria-hidden="true">✓</Menu.ItemIndicator>
  {/if}
</Menu.CheckboxItem>
