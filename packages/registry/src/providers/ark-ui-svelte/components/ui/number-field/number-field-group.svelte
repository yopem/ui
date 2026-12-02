<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { NumberInput } from "@ark-ui/svelte/number-input"

  type Props = ComponentProps<typeof NumberInput.Control> & {
    variant?: string
    size?: string
  }

  let { ref = $bindable(null), variant, size, ...props }: Props = $props()
</script>

<NumberInput.Control
  data-slot="number-field-group"
  {...props}
  bind:ref
  data-variant={variant}
  data-size={size}
/>
