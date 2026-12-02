<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Menu } from "@ark-ui/svelte/menu"

  type Props = ComponentProps<typeof Menu.Item> & { href: string }

  let {
    ref = $bindable(null),
    href,
    asChild,
    children,
    ...props
  }: Props = $props()
</script>

{#snippet link(forward: Parameters<NonNullable<Props["asChild"]>>[0])}
  <a {...forward()} {href}>{@render children?.()}</a>
{/snippet}

<Menu.Item
  data-slot="context-menu-link-item"
  {...props}
  bind:ref
  asChild={asChild ?? link}
/>
