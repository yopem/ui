<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Tooltip } from "@ark-ui/svelte/tooltip"

  type Props = ComponentProps<typeof Tooltip.Root>

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    ...props
  }: Props = $props()
</script>

<Tooltip.Root {...props} bind:open bind:triggerValue />
