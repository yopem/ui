<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Tooltip } from "@ark-ui/svelte/tooltip"
  import { Portal } from "@ark-ui/svelte/portal"

  type Props = ComponentProps<typeof Tooltip.Content> & { portalled?: boolean }

  let { ref = $bindable(null), portalled = true, ...props }: Props = $props()
</script>

<Portal disabled={!portalled}>
  <Tooltip.Positioner data-slot="tooltip-popup-positioner">
    <Tooltip.Content data-slot="tooltip-popup" {...props} bind:ref />
  </Tooltip.Positioner>
</Portal>
