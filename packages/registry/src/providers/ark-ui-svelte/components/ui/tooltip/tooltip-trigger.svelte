<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Tooltip } from "@ark-ui/svelte/tooltip"

  type Props = ComponentProps<typeof Tooltip.Trigger>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Tooltip.Trigger data-slot="tooltip-trigger" {...props} bind:ref />
