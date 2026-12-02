<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Popover } from "@ark-ui/svelte/popover"

  type Props = ComponentProps<typeof Popover.Root>

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    ...props
  }: Props = $props()
</script>

<Popover.Root {...props} bind:open bind:triggerValue />
