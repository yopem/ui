<script module lang="ts">
  import type { SelectValueChangeDetails } from "@ark-ui/svelte/select"
  import { createListCollection } from "@ark-ui/svelte/select"
  import {
    Select,
    SelectItem,
    SelectPopup,
    SelectTrigger,
    SelectValue,
  } from "@registry/providers/ark-ui-svelte/components/ui/select/index"

  export interface BlockSelectProps {
    options: readonly { value: string; label: string }[]
    value?: string
    defaultValue?: string
    onValueChange?: (value: string) => void
    name?: string
    id?: string
    "aria-label"?: string
    "aria-labelledby"?: string
    disabled?: boolean
    required?: boolean
  }

  function getSelectProps(
    defaultValue: string | undefined,
    value: string | undefined,
    id: string | undefined,
  ) {
    return {
      defaultValue: defaultValue === undefined ? undefined : [defaultValue],
      value: value === undefined ? undefined : [value],
      ids: id === undefined ? undefined : { trigger: id },
    }
  }
</script>

<script lang="ts">
  let {
    options,
    value,
    defaultValue,
    onValueChange,
    name,
    id,
    disabled,
    required,
    ...labelProps
  }: BlockSelectProps = $props()

  const collection = $derived(createListCollection({ items: [...options] }))

  const selectProps = $derived(
    getSelectProps(defaultValue ?? options[0]?.value, value, id),
  )

  function selectValue({
    value: [nextValue],
  }: SelectValueChangeDetails<BlockSelectProps["options"][number]>) {
    if (nextValue !== undefined) onValueChange?.(nextValue)
  }
</script>

<Select
  {collection}
  {disabled}
  {name}
  onValueChange={selectValue}
  {required}
  {...selectProps}
>
  <SelectTrigger data-block-hover="control" {...labelProps}>
    <SelectValue />
  </SelectTrigger><SelectPopup>
    {#each options as option (option.value)}
      <SelectItem item={option}>{option.label}</SelectItem>
    {/each}
  </SelectPopup>
</Select>
