<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Popover } from "@ark-ui/svelte/popover"

  type Props = ComponentProps<typeof Popover.Title>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Popover.Title data-slot="popover-title" {...props} bind:ref />
