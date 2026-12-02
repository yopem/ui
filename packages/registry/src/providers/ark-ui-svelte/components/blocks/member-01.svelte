<script lang="ts">
  import { HStack } from "@registry/providers/ark-ui-svelte/components/ui/hstack/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Avatar, AvatarFallback } from "@registry/providers/ark-ui-svelte/components/ui/avatar/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import type { MemberDirectoryProps, MemberEntry } from "./member-shared"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectorySearch from "./directory-search.svelte"
  import { directoryStyles, matchesDirectory } from "./member-directory-shared"
  import "./member-directory-shared.css"
  import MemberAvailability from "./member-availability.svelte"
  import { memberEntries } from "./member-shared"
  import DirectoryList from "./directory-list.svelte"

  let {
    title = "Team directory",
    entries = memberEntries,
  }: MemberDirectoryProps = $props()

  let query = $state("")

  const matches = $derived(
    entries.filter(({ name, role, department }) =>
      matchesDirectory(query, name, role, department),
    ),
  )

  function setQuery(value: typeof query) {
    query = value
  }
</script>

{#snippet renderMember(entry: MemberEntry)}
  <Card>
    <CardPanel>
      <Stack>
        <HStack>
          <Avatar aria-hidden="true">
            <AvatarFallback>
              {entry.name
                .split(/\s+/)
                .slice(0, 2)
                .map((word) => word[0])
                .join("")}
            </AvatarFallback>
          </Avatar><Stack class={directoryStyles.tight}>
            <Text class={directoryStyles.name}>{entry.name}</Text><Text
              class={directoryStyles.meta}
            >
              {entry.role}
            </Text>
          </Stack>
        </HStack><HStack class={directoryStyles.spread}>
          <Text class={directoryStyles.meta}>
            {entry.department}
          </Text><MemberAvailability value={entry.availability} />
        </HStack>
      </Stack>
    </CardPanel>
  </Card>
{/snippet}

<DirectoryFrame
  {title}
  description="Find teammates by name, role, or department."
>
  <DirectorySearch
    label="Search members"
    value={query}
    onChange={setQuery}
    count={matches.length}
  /><DirectoryList
    {...{
      entries: matches,
      class: directoryStyles.grid,
      renderEntry: renderMember,
    }}
  />
</DirectoryFrame>
