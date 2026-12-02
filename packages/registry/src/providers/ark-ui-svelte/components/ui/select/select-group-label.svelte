<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Select } from "@ark-ui/svelte/select"

  type Props = ComponentProps<typeof Select.ItemGroupLabel>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Select.ItemGroupLabel data-slot="select-group-label" {...props} bind:ref />
