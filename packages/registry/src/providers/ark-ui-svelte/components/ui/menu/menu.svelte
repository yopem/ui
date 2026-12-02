<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Menu } from "@ark-ui/svelte/menu"

  type Props = ComponentProps<typeof Menu.Root>

  let {
    open = $bindable(),
    highlightedValue = $bindable(),
    triggerValue = $bindable(),
    ...props
  }: Props = $props()
</script>

<Menu.Root {...props} bind:open bind:highlightedValue bind:triggerValue />
