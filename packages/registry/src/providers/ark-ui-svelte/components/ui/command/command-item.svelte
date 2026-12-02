<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Combobox } from "@ark-ui/svelte/combobox"
  import { useComboboxContext } from "@ark-ui/svelte/combobox"

  type Props = ComponentProps<typeof Combobox.Item>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()

  const combobox = useComboboxContext()
</script>

{#if combobox().collection.has(combobox().collection.getItemValue(props.item))}
  <Combobox.Item data-slot="command-item" {...props} bind:ref {asChild}>
    {#if !asChild}
      <Combobox.ItemText>
        {#if children}{@render children()}{:else}{combobox().collection.stringifyItem(
            props.item,
          )}{/if}
      </Combobox.ItemText>
      <Combobox.ItemIndicator aria-hidden="true">✓</Combobox.ItemIndicator>
    {/if}
  </Combobox.Item>
{/if}
