<script lang="ts">
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { CustomerDirectoryProps, CustomerEntry } from "./customer-shared"
  import CustomerContact from "./customer-contact.svelte"
  import { customerEntries } from "./customer-shared"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectorySearch from "./directory-search.svelte"
  import { directoryStyles, matchesDirectory } from "./member-directory-shared"
  import "./member-directory-shared.css"
  import DirectoryList from "./directory-list.svelte"

  let {
    title = "Customer contacts",
    entries = customerEntries,
  }: CustomerDirectoryProps = $props()

  let query = $state("")

  const matches = $derived(
    entries.filter(({ name, contact, email }) =>
      matchesDirectory(query, name, contact, email),
    ),
  )

  function setQuery(value: typeof query) {
    query = value
  }
</script>

{#snippet renderCustomer(entry: CustomerEntry)}
  <Flex class={directoryStyles.spread}>
    <Stack class={directoryStyles.tight}>
      <Text class={directoryStyles.name}>{entry.contact}</Text><Text
        class={directoryStyles.meta}
      >
        {entry.name}
      </Text>
    </Stack><Text class={directoryStyles.meta}>
      <CustomerContact {entry} />
    </Text>
  </Flex>
{/snippet}

<DirectoryFrame
  {title}
  description="Find the primary contact for a customer account."
>
  <DirectorySearch
    label="Search contacts"
    value={query}
    onChange={setQuery}
    count={matches.length}
  /><DirectoryList
    {...{
      entries: matches,
      itemClass: directoryStyles.row,
      renderEntry: renderCustomer,
    }}
  />
</DirectoryFrame>
