<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Select } from "@ark-ui/svelte/select"

  type Props = ComponentProps<typeof Select.Label>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Select.Label data-slot="select-label" {...props} bind:ref />
