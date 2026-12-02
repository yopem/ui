<script lang="ts">
  import {
    Command,
    CommandInput,
    CommandList,
    CommandItem,
  } from "@registry/providers/ark-ui-svelte/components/ui/command"
  import { createListCollection } from "@ark-ui/svelte/collection"

  const collection = createListCollection({ items: ["London", "Tokyo"] })
</script>

<Command {collection}>
  <CommandInput aria-label="Destination" />
  <CommandList>
    {#each collection.items as item (item)}<CommandItem {item}>
        {item}
      </CommandItem>{/each}
  </CommandList>
</Command>
