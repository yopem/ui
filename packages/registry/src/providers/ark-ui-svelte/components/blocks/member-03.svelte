<script lang="ts">
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Badge } from "@registry/providers/ark-ui-svelte/components/ui/badge/index"
  import type { MemberDirectoryProps, MemberEntry } from "./member-shared"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectorySearch from "./directory-search.svelte"
  import { directoryStyles, matchesDirectory } from "./member-directory-shared"
  import "./member-directory-shared.css"
  import MemberContact from "./member-contact.svelte"
  import { memberEntries } from "./member-shared"
  import DirectoryList from "./directory-list.svelte"

  let {
    title = "Skills directory",
    entries = memberEntries,
  }: MemberDirectoryProps = $props()

  let query = $state("")

  const matches = $derived(
    entries.filter(({ skills }) => matchesDirectory(query, ...skills)),
  )

  function setQuery(value: typeof query) {
    query = value
  }
</script>

{#snippet renderMember(entry: MemberEntry)}
  <Flex class={directoryStyles.spread}>
    <Stack class={directoryStyles.tight}>
      <Text class={directoryStyles.name}>{entry.name}</Text><MemberContact
        {entry}
      />
    </Stack><Flex class={directoryStyles.spread}>
      {#each entry.skills as skill (skill)}
        <Badge variant="outline">{skill}</Badge>
      {/each}
    </Flex>
  </Flex>
{/snippet}

<DirectoryFrame {title} description="Find a teammate who can help with a task.">
  <DirectorySearch
    label="Search skills"
    value={query}
    onChange={setQuery}
    count={matches.length}
  /><DirectoryList
    {...{
      entries: matches,
      itemClass: directoryStyles.row,
      renderEntry: renderMember,
    }}
  />
</DirectoryFrame>
