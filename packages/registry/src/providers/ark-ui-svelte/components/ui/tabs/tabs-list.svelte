<script lang="ts">
  import { tabsSizeContext, type TabsSize, type TabsVariant } from "./types"
  import { setContext, type ComponentProps } from "svelte"
  import { Tabs } from "@ark-ui/svelte/tabs"

  type Props = ComponentProps<typeof Tabs.List> & {
    variant?: TabsVariant
    size?: TabsSize
  }

  let {
    ref = $bindable(null),
    children,
    asChild,
    variant = "default",
    size = "default",
    ...props
  }: Props = $props()

  setContext(tabsSizeContext, () => size)
</script>
<Tabs.List
  data-slot="tabs-list"
  {...props}
  bind:ref
  {asChild}
  data-variant={variant}
  data-size={size}
>
  {@render children?.()}
  {#if !asChild}<Tabs.Indicator data-slot="tab-indicator" />{/if}
</Tabs.List>
