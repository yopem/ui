<script lang="ts">
  import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectPopup,
    SelectItem,
    SelectLabel,
  } from "@registry/providers/ark-ui-svelte/components/ui/select"
  import { createListCollection } from "@ark-ui/svelte/collection"

  const collection = createListCollection({ items: ["London", "Tokyo"] })
</script>

<Select {collection}>
  <SelectLabel>Destination</SelectLabel>
  <SelectTrigger>
    <SelectValue placeholder="Choose city" />
  </SelectTrigger>
  <SelectPopup>
    {#each collection.items as item (item)}<SelectItem {item}>
        {item}
      </SelectItem>{/each}
  </SelectPopup>
</Select>
