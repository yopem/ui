<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Switch } from "@ark-ui/svelte/switch"

  type Props = ComponentProps<typeof Switch.Root>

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

<Switch.Root
  data-slot="switch"
  {...props}
  bind:ref
  bind:checked
  {asChild}
  aria-label={asChild ? ariaLabel : undefined}
  aria-labelledby={asChild ? ariaLabelledBy : undefined}
>
  {#if !asChild}
    <Switch.Control data-slot="switch-control">
      <Switch.Thumb data-slot="switch-thumb" />
    </Switch.Control>
    <Switch.HiddenInput
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
    />
    {#if children}<Switch.Label>{@render children()}</Switch.Label>{/if}
  {/if}
</Switch.Root>
