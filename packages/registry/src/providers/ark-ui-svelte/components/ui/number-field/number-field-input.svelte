<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { NumberInput } from "@ark-ui/svelte/number-input"

  type Props = ComponentProps<typeof NumberInput.Input>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<NumberInput.Input data-slot="number-field-input" {...props} bind:ref />
