<script lang="ts">
  import type { MemberDirectoryProps, MemberEntry } from "./member-shared"
  import DirectoryEmpty from "./directory-empty.svelte"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectoryTable from "./directory-table.svelte"
  import MemberAvailability from "./member-availability.svelte"
  import { memberEntries } from "./member-shared"

  const columns = [
    { label: "Member", render: renderName1 },
    { label: "Time zone", render: renderTimezone2 },
    {
      label: "Availability",
      render: renderItem1,
    },
  ]

  let {
    title = "Team availability",
    entries = memberEntries,
  }: MemberDirectoryProps = $props()
</script>

{#snippet renderTimezone2(entry: MemberEntry)}{entry.timeZone}{/snippet}

{#snippet renderName1(entry: MemberEntry)}{entry.name}{/snippet}

{#snippet renderItem1(entry: MemberEntry)}
  <MemberAvailability value={entry.availability} />
{/snippet}

<DirectoryFrame
  {title}
  description="Compare time zones and availability before you schedule work."
>
  {#if entries.length}<DirectoryTable
      {title}
      {entries}
      {columns}
    />{:else}<DirectoryEmpty>No members.</DirectoryEmpty>{/if}
</DirectoryFrame>
