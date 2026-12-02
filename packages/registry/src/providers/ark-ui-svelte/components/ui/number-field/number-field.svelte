<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { NumberInput } from "@ark-ui/svelte/number-input"

  type Props = ComponentProps<typeof NumberInput.Root> & {
    variant?: string
    size?: string
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    variant,
    size,
    ...props
  }: Props = $props()
</script>

<NumberInput.Root
  data-slot="number-field"
  {...props}
  bind:ref
  bind:value
  data-variant={variant}
  data-size={size}
/>
