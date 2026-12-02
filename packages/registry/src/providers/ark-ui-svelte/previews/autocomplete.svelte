<script lang="ts">
  import {
    Autocomplete,
    AutocompleteInput,
    AutocompletePopup,
    AutocompleteItem,
  } from "@registry/providers/ark-ui-svelte/components/ui/autocomplete"
  import { Combobox as ComboboxPrimitive } from "@ark-ui/svelte/combobox"
  import { createListCollection } from "@ark-ui/svelte/collection"

  const collection = createListCollection({ items: ["London", "Tokyo"] })
</script>

<Autocomplete {collection}>
  <ComboboxPrimitive.Control>
    <AutocompleteInput aria-label="Destination" />
  </ComboboxPrimitive.Control>
  <AutocompletePopup aria-label="Destinations">
    {#each collection.items as item (item)}<AutocompleteItem {item}>
        {item}
      </AutocompleteItem>{/each}
  </AutocompletePopup>
</Autocomplete>
