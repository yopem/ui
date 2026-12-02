<script lang="ts" generics="T extends CollectionItem = CollectionItem">
  import type { ComponentProps } from "svelte"
  import { Combobox } from "@ark-ui/svelte/combobox"
  import type { CollectionItem } from "@ark-ui/svelte/collection"

  type Props = ComponentProps<typeof Combobox.Root<T>>

  let {
    ref = $bindable(null),
    open = $bindable(),
    value = $bindable(),
    inputValue = $bindable(),
    highlightedValue = $bindable(),
    ...props
  }: Props = $props()
</script>

<Combobox.Root
  data-slot="autocomplete"
  {...props}
  bind:ref
  bind:open
  bind:value
  bind:inputValue
  bind:highlightedValue
  selectionBehavior={props.selectionBehavior ?? "replace"}
/>
