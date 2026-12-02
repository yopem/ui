<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { ScrollArea } from "@ark-ui/svelte/scroll-area"

  type Props = ComponentProps<typeof ScrollArea.Scrollbar>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<ScrollArea.Scrollbar data-slot="scroll-bar" {...props} bind:ref {asChild}>
  {#if !asChild}
    {#if children}{@render children()}{:else}<ScrollArea.Thumb
        data-slot="scroll-thumb"
      />{/if}
  {/if}
</ScrollArea.Scrollbar>
