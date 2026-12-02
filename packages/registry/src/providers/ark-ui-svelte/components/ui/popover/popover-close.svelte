<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Popover } from "@ark-ui/svelte/popover"

  type Props = ComponentProps<typeof Popover.CloseTrigger>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<Popover.CloseTrigger
  data-slot="popover-close"
  {...props}
  bind:ref
  aria-label={props["aria-label"] ??
    (children || asChild ? undefined : "Close")}
  {asChild}
>
  {#if !asChild}
    {#if children}{@render children()}{:else}×{/if}
  {/if}
</Popover.CloseTrigger>
