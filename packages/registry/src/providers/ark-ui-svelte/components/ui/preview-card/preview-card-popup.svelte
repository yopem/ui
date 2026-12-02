<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { HoverCard } from "@ark-ui/svelte/hover-card"
  import { Portal } from "@ark-ui/svelte/portal"

  type Props = ComponentProps<typeof HoverCard.Content> & {
    portalled?: boolean
  }

  let { ref = $bindable(null), portalled = true, ...props }: Props = $props()
</script>

<Portal disabled={!portalled}>
  <HoverCard.Positioner data-slot="preview-card-popup-positioner">
    <HoverCard.Content data-slot="preview-card-popup" {...props} bind:ref />
  </HoverCard.Positioner>
</Portal>
