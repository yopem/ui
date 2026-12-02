<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { NumberInput } from "@ark-ui/svelte/number-input"

  type Props = ComponentProps<typeof NumberInput.Scrubber> & { label?: string }

  let {
    ref = $bindable(null),
    children,
    asChild,
    label,
    ...props
  }: Props = $props()
</script>

<NumberInput.Scrubber
  data-slot="number-field-scrub-area"
  {...props}
  {asChild}
  bind:ref
>
  {#if !asChild}
    {#if children}
      {@render children()}
    {:else if label}
      <NumberInput.Label>{label}</NumberInput.Label>
    {/if}
  {/if}
</NumberInput.Scrubber>
