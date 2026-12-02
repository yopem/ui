<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Popover } from "@ark-ui/svelte/popover"

  type Props = ComponentProps<typeof Popover.Trigger>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Popover.Trigger data-slot="popover-trigger" {...props} bind:ref />
