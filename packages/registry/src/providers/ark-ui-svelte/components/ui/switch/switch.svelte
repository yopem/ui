<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Switch } from "@ark-ui/svelte/switch"

  type Props = ComponentProps<typeof Switch.Root>

  let {
    ref = $bindable(null),
    checked = $bindable(),
    children,
    asChild,
    ...props
  }: Props = $props()
</script>

<Switch.Root data-slot="switch" {...props} bind:ref bind:checked {asChild}>
  {#if !asChild}
    <Switch.Control data-slot="switch-control">
      <Switch.Thumb data-slot="switch-thumb" />
    </Switch.Control>
    <Switch.HiddenInput />
    {#if children}<Switch.Label>{@render children()}</Switch.Label>{/if}
  {/if}
</Switch.Root>
