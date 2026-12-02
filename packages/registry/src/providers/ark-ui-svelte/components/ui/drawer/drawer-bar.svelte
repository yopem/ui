<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Drawer } from "@ark-ui/svelte/drawer"

  type Props = ComponentProps<typeof Drawer.Grabber>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<Drawer.Grabber data-slot="drawer-bar" {...props} bind:ref {asChild}>
  {#if !asChild}
    <Drawer.GrabberIndicator />
  {/if}
</Drawer.Grabber>
