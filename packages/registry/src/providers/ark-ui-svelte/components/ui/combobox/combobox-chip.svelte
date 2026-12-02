<script lang="ts">
  import { useComboboxContext } from "@ark-ui/svelte/combobox"
  import type { ComponentProps } from "svelte"
  import type { SvelteHTMLElements } from "svelte/elements"
  import ComboboxChipRemove from "./combobox-chip-remove.svelte"

  type Props = SvelteHTMLElements["span"] & {
    value: string
    removeProps?: ComponentProps<typeof ComboboxChipRemove>
    ref?: HTMLSpanElement | null
  }

  let {
    value,
    children,
    removeProps,
    ref = $bindable(null),
    ...props
  }: Props = $props()

  const combobox = useComboboxContext()

  const onclick: NonNullable<SvelteHTMLElements["button"]["onclick"]> = (
    event,
  ) => {
    removeProps?.onclick?.(event)

    if (!event.defaultPrevented) combobox().clearValue(value)
  }
</script>

<span data-slot="combobox-chip" {...props} bind:this={ref}>
  {#if children}{@render children()}{:else}{combobox().collection.stringify(
      value,
    )}{/if}
  <ComboboxChipRemove
    aria-label={`Remove ${combobox().collection.stringify(value) || value}`}
    {...removeProps}
    {onclick}
  />
</span>
