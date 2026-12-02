<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Select } from "@ark-ui/svelte/select"
  import { Portal } from "@ark-ui/svelte/portal"

  type Props = ComponentProps<typeof Select.Content> & { portalled?: boolean }

  let { ref = $bindable(null), portalled = true, ...props }: Props = $props()
</script>

<Portal disabled={!portalled}>
  <Select.Positioner data-slot="select-popup-positioner">
    <Select.Content data-slot="select-popup" {...props} bind:ref />
  </Select.Positioner>
</Portal>
