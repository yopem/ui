<script lang="ts" generics="T extends CollectionItem = CollectionItem">
  import type { ComponentProps } from "svelte"
  import { Select } from "@ark-ui/svelte/select"
  import type { CollectionItem } from "@ark-ui/svelte/collection"

  type Props = ComponentProps<typeof Select.Root<T>>

  let {
    ref = $bindable(null),
    value = $bindable(),
    open = $bindable(),
    highlightedValue = $bindable(),
    children,
    asChild,
    ...props
  }: Props = $props()
</script>

<Select.Root
  data-slot="select"
  {...props}
  bind:ref
  bind:value
  bind:open
  bind:highlightedValue
  {asChild}
>
  {#if !asChild}
    {@render children?.()}
    <Select.HiddenSelect />
  {/if}
</Select.Root>
