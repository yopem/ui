<script lang="ts">
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { CustomerDirectoryProps, CustomerEntry } from "./customer-shared"
  import { customerEntries } from "./customer-shared"
  import DirectoryDate from "./directory-date.svelte"
  import DirectoryEmpty from "./directory-empty.svelte"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectoryList from "./directory-list.svelte"
  import { directoryStyles } from "./member-directory-shared"
  import "./member-directory-shared.css"

  let {
    title = "Renewal calendar",
    entries = customerEntries,
  }: CustomerDirectoryProps = $props()

  const renewals = $derived(
    [...entries].sort((first, second) =>
      first.renewalDate.localeCompare(second.renewalDate),
    ),
  )
</script>

{#snippet renderCustomer(entry: CustomerEntry)}
  <Flex class={directoryStyles.spread}>
    <Stack class={directoryStyles.tight}>
      <Text class={directoryStyles.name}>{entry.name}</Text><Text
        class={directoryStyles.meta}
      >
        Owner: {entry.owner}
      </Text>
    </Stack><Text class={directoryStyles.meta}>
      <DirectoryDate value={entry.renewalDate} />
    </Text>
  </Flex>
{/snippet}

<DirectoryFrame
  {title}
  description="Review renewal dates and check who owns each account."
>
  {#if renewals.length}<DirectoryList
      entries={renewals}
      itemClass={directoryStyles.row}
      renderEntry={renderCustomer}
    />{:else}<DirectoryEmpty>No renewals.</DirectoryEmpty>{/if}
</DirectoryFrame>
