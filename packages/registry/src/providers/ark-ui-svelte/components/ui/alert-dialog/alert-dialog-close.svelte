<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Dialog } from "@ark-ui/svelte/dialog"

  type Props = ComponentProps<typeof Dialog.CloseTrigger>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<Dialog.CloseTrigger
  data-slot="alert-dialog-close"
  {...props}
  bind:ref
  aria-label={props["aria-label"] ??
    (children || asChild ? undefined : "Close")}
  {asChild}
>
  {#if !asChild}
    {#if children}{@render children()}{:else}×{/if}
  {/if}
</Dialog.CloseTrigger>
