<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Combobox } from "@ark-ui/svelte/combobox"
  import { Portal } from "@ark-ui/svelte/portal"

  type Props = ComponentProps<typeof Combobox.Content> & { portalled?: boolean }

  let { ref = $bindable(null), portalled = true, ...props }: Props = $props()
</script>

<Portal disabled={!portalled}>
  <Combobox.Positioner data-slot="combobox-popup-positioner">
    <Combobox.Content data-slot="combobox-popup" {...props} bind:ref />
  </Combobox.Positioner>
</Portal>
