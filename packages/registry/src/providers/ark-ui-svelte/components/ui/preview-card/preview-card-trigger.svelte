<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { HoverCard } from "@ark-ui/svelte/hover-card"

  type Props = ComponentProps<typeof HoverCard.Trigger>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<HoverCard.Trigger data-slot="preview-card-trigger" {...props} bind:ref />
