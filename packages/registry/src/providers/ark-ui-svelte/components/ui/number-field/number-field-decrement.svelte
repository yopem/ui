<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { NumberInput } from "@ark-ui/svelte/number-input"

  type Props = ComponentProps<typeof NumberInput.DecrementTrigger>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<NumberInput.DecrementTrigger
  data-slot="number-field-decrement"
  {...props}
  bind:ref
  aria-label={props["aria-label"] ??
    (children || asChild ? undefined : "Decrease")}
  {asChild}
>
  {#if !asChild}
    {#if children}{@render children()}{:else}−{/if}
  {/if}
</NumberInput.DecrementTrigger>
