<script lang="ts">
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { MemberDirectoryProps, MemberEntry } from "./member-shared"
  import DirectoryDisclosure from "./directory-disclosure.svelte"
  import DirectoryEmpty from "./directory-empty.svelte"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectoryList from "./directory-list.svelte"
  import { directoryStyles } from "./member-directory-shared"
  import "./member-directory-shared.css"
  import MemberContact from "./member-contact.svelte"
  import { memberEntries } from "./member-shared"

  let {
    title = "Member contacts",
    entries = memberEntries,
  }: MemberDirectoryProps = $props()
</script>

{#snippet renderMember(entry: MemberEntry)}
  <DirectoryDisclosure name={entry.name}>
    <Text>{entry.role}· {entry.department}</Text><Text
      class={directoryStyles.meta}
    >
      Time zone: {entry.timeZone}
    </Text><MemberContact {entry} />
  </DirectoryDisclosure>
{/snippet}

<DirectoryFrame
  {title}
  description="Open a member's entry to see their contact details."
>
  {#if entries.length}<DirectoryList
      {entries}
      itemClass={directoryStyles.row}
      renderEntry={renderMember}
    />{:else}<DirectoryEmpty>No members.</DirectoryEmpty>{/if}
</DirectoryFrame>
