<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Drawer } from "@ark-ui/svelte/drawer"

  type Props = ComponentProps<typeof Drawer.CloseTrigger>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<Drawer.CloseTrigger
  data-slot="drawer-close"
  {...props}
  bind:ref
  aria-label={props["aria-label"] ??
    (children || asChild ? undefined : "Close")}
  {asChild}
>
  {#if !asChild}
    {#if children}{@render children()}{:else}×{/if}
  {/if}
</Drawer.CloseTrigger>
