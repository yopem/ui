<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { ScrollArea } from "@ark-ui/svelte/scroll-area"

  type Props = ComponentProps<typeof ScrollArea.Root>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<ScrollArea.Root data-slot="scroll-area" {...props} bind:ref {asChild}>
  {#if !asChild}
    <ScrollArea.Viewport data-slot="scroll-area-viewport">
      <ScrollArea.Content data-slot="scroll-area-content">
        {@render children?.()}
      </ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar orientation="vertical" data-slot="scroll-bar">
      <ScrollArea.Thumb data-slot="scroll-thumb" />
    </ScrollArea.Scrollbar>
    <ScrollArea.Corner />
  {/if}
</ScrollArea.Root>
