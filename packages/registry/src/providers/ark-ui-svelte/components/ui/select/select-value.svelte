<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Select } from "@ark-ui/svelte/select"

  type Props = ComponentProps<typeof Select.ValueText>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Select.ValueText data-slot="select-value" {...props} bind:ref />
