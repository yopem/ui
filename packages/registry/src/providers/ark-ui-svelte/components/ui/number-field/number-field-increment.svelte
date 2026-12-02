<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { NumberInput } from "@ark-ui/svelte/number-input"

  type Props = ComponentProps<typeof NumberInput.IncrementTrigger>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<NumberInput.IncrementTrigger
  data-slot="number-field-increment"
  {...props}
  bind:ref
  aria-label={props["aria-label"] ??
    (children || asChild ? undefined : "Increase")}
  {asChild}
>
  {#if !asChild}
    {#if children}{@render children()}{:else}+{/if}
  {/if}
</NumberInput.IncrementTrigger>
