<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { PinInput } from "@ark-ui/svelte/pin-input"

  type Props = ComponentProps<typeof PinInput.Input>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<PinInput.Input data-slot="otp-field-input" {...props} bind:ref />
