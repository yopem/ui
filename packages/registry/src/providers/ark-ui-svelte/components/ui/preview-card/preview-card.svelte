<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { HoverCard } from "@ark-ui/svelte/hover-card"

  type Props = ComponentProps<typeof HoverCard.Root>

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    ...props
  }: Props = $props()
</script>

<HoverCard.Root {...props} bind:open bind:triggerValue />
