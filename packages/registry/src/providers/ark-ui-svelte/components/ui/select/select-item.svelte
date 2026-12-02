<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Select } from "@ark-ui/svelte/select"
  import { useSelectContext } from "@ark-ui/svelte/select"

  type Props = ComponentProps<typeof Select.Item>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()

  const select = useSelectContext()
</script>

<Select.Item data-slot="select-item" {...props} bind:ref {asChild}>
  {#if !asChild}
    <Select.ItemText>
      {#if children}{@render children()}{:else}{select().collection.stringifyItem(
          props.item,
        )}{/if}
    </Select.ItemText>
    <Select.ItemIndicator aria-hidden="true">✓</Select.ItemIndicator>
  {/if}
</Select.Item>
