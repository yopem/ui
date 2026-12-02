<script lang="ts">
  import { Combobox, ComboboxInput, ComboboxPopup, ComboboxItem } from "@registry/providers/ark-ui-svelte/components/ui/combobox"
  import { createListCollection } from "@ark-ui/svelte/collection"
  const collection = createListCollection({ items: ["London", "Tokyo"] })
</script>

<Combobox {collection}>
<ComboboxInput aria-label="Destination" />
<ComboboxPopup>{#each collection.items as item (item)}<ComboboxItem {item}>{item}</ComboboxItem>{/each}</ComboboxPopup>
</Combobox>
