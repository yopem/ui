<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Checkbox } from "@ark-ui/svelte/checkbox"

  type Props = ComponentProps<typeof Checkbox.Root>

  let {
    ref = $bindable(null),
    checked = $bindable(),
    children,
    asChild,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...props
  }: Props = $props()
</script>

<Checkbox.Root
  data-slot="checkbox"
  {...props}
  bind:ref
  bind:checked
  {asChild}
  aria-label={asChild ? ariaLabel : undefined}
  aria-labelledby={asChild ? ariaLabelledBy : undefined}
>
  {#if !asChild}
    <Checkbox.Control data-slot="checkbox-control">
      <Checkbox.Indicator data-slot="checkbox-indicator" aria-hidden="true">
        ✓
      </Checkbox.Indicator>
    </Checkbox.Control>
    <Checkbox.HiddenInput
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
    />
    {#if children}<Checkbox.Label>{@render children()}</Checkbox.Label>{/if}
  {/if}
</Checkbox.Root>
