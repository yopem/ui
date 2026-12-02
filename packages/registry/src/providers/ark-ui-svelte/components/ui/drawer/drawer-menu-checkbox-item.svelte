<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Checkbox } from "@ark-ui/svelte/checkbox"

  type Props = ComponentProps<typeof Checkbox.Root> & {
    variant?: "default" | "switch"
  }

  let {
    variant = "default",
    ref = $bindable(null),
    checked = $bindable(),
    children,
    asChild,
    ...props
  }: Props = $props()
</script>

<Checkbox.Root
  data-variant={variant}
  data-slot="drawer-menu-checkbox-item"
  {...props}
  bind:ref
  bind:checked
  {asChild}
>
  {#if !asChild}
    <Checkbox.Control data-slot="checkbox-control">
      <Checkbox.Indicator data-slot="checkbox-indicator" aria-hidden="true">
        ✓
      </Checkbox.Indicator>
    </Checkbox.Control>
    <Checkbox.HiddenInput />
    {#if children}<Checkbox.Label>{@render children()}</Checkbox.Label>{/if}
  {/if}
</Checkbox.Root>
