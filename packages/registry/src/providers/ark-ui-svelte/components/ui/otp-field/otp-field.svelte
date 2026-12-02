<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { PinInput } from "@ark-ui/svelte/pin-input"

  type Props = ComponentProps<typeof PinInput.Root>

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    asChild,
    ...props
  }: Props = $props()
</script>

<PinInput.Root data-slot="otp-field" {...props} bind:ref bind:value {asChild}>
  {#if !asChild}
    {@render children?.()}
    <PinInput.HiddenInput />
  {/if}
</PinInput.Root>
