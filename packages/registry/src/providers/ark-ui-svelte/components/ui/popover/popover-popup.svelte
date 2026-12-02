<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Popover } from "@ark-ui/svelte/popover"
  import { Portal } from "@ark-ui/svelte/portal"

  type Props = ComponentProps<typeof Popover.Content> & { portalled?: boolean }

  let { ref = $bindable(null), portalled = true, ...props }: Props = $props()
</script>

<Portal disabled={!portalled}>
  <Popover.Positioner data-slot="popover-popup-positioner">
    <Popover.Content data-slot="popover-popup" {...props} bind:ref />
  </Popover.Positioner>
</Portal>
