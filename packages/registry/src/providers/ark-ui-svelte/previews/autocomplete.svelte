<script lang="ts">
  import { Autocomplete, AutocompleteInput, AutocompletePopup, AutocompleteItem } from "@registry/providers/ark-ui-svelte/components/ui/autocomplete"
  import { createListCollection } from "@ark-ui/svelte/collection"
  const collection = createListCollection({ items: ["London", "Tokyo"] })
</script>

<Autocomplete {collection}>
<AutocompleteInput aria-label="Destination" />
<AutocompletePopup>{#each collection.items as item (item)}<AutocompleteItem {item}>{item}</AutocompleteItem>{/each}</AutocompletePopup>
</Autocomplete>
