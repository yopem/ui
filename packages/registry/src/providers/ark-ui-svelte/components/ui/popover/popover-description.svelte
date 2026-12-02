<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Popover } from "@ark-ui/svelte/popover"

  type Props = ComponentProps<typeof Popover.Description>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Popover.Description data-slot="popover-description" {...props} bind:ref />
