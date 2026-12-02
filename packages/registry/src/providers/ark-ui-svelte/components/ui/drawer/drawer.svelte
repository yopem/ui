<script lang="ts">
  import { setContext, type ComponentProps } from "svelte"
  import { Drawer } from "@ark-ui/svelte/drawer"

  type Props = ComponentProps<typeof Drawer.Root>

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    snapPoint = $bindable(),
    ...props
  }: Props = $props()

  setContext("yopem-drawer-viewport", false)
</script>

<Drawer.Root {...props} bind:open bind:triggerValue bind:snapPoint />
