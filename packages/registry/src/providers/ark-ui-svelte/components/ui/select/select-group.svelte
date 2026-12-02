<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Select } from "@ark-ui/svelte/select"

  type Props = ComponentProps<typeof Select.ItemGroup>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Select.ItemGroup data-slot="select-group" {...props} bind:ref />
