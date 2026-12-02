<script lang="ts" generics="T extends CollectionItem = CollectionItem">
  import type { ComponentProps } from "svelte"
  import { Combobox } from "@ark-ui/svelte/combobox"
  import type { CollectionItem } from "@ark-ui/svelte/collection"

  type Props = ComponentProps<typeof Combobox.Root<T>>

  let {
    ref = $bindable(null),
    open = $bindable(true),
    value = $bindable(),
    inputValue = $bindable(),
    highlightedValue = $bindable(),
    children,
    asChild,
    collection,
    onInputValueChange,
    ...props
  }: Props = $props()

  let query = $state("")

  const filtered = $derived(
    (collection instanceof Function ? collection() : collection).filter(
      (text) => text.toLocaleLowerCase().includes(query.toLocaleLowerCase()),
    ),
  )

  function filter(
    details: Parameters<NonNullable<Props["onInputValueChange"]>>[0],
  ) {
    query = details.inputValue
    onInputValueChange?.(details)
  }
</script>

<Combobox.Root
  data-slot="command"
  {...props}
  bind:ref
  bind:open
  bind:value
  bind:inputValue
  bind:highlightedValue
  collection={filtered}
  onInputValueChange={filter}
  allowCustomValue={false}
  {asChild}
>
  {#if !asChild}
    {@render children?.()}
  {/if}
</Combobox.Root>
