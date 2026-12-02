<script lang="ts">
  import {
    Combobox,
    ComboboxInput,
    ComboboxPopup,
    ComboboxItem,
  } from "@registry/providers/ark-ui-svelte/components/ui/combobox"
  import { Combobox as ComboboxPrimitive } from "@ark-ui/svelte/combobox"
  import { createListCollection } from "@ark-ui/svelte/collection"

  const collection = createListCollection({ items: ["London", "Tokyo"] })
</script>

<Combobox {collection}>
  <ComboboxPrimitive.Control>
    <ComboboxInput aria-label="Destination" />
  </ComboboxPrimitive.Control>
  <ComboboxPopup aria-label="Destinations">
    {#each collection.items as item (item)}<ComboboxItem {item}>
        {item}
      </ComboboxItem>{/each}
  </ComboboxPopup>
</Combobox>
