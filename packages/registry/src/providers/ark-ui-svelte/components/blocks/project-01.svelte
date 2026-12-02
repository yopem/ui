<script lang="ts">
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import type { ProjectDirectoryProps, ProjectEntry } from "./project-shared"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectorySearch from "./directory-search.svelte"
  import { directoryStyles, matchesDirectory } from "./member-directory-shared"
  import "./member-directory-shared.css"
  import ProjectName from "./project-name.svelte"
  import ProjectStatus from "./project-status.svelte"
  import { projectEntries } from "./project-shared"
  import DirectoryList from "./directory-list.svelte"

  let {
    title = "Project directory",
    entries = projectEntries,
  }: ProjectDirectoryProps = $props()

  let query = $state("")

  const matches = $derived(
    entries.filter(({ name, lead, summary }) =>
      matchesDirectory(query, name, lead, summary),
    ),
  )

  function setQuery(value: typeof query) {
    query = value
  }
</script>

{#snippet renderProject(entry: ProjectEntry)}
  <Card>
    <CardPanel>
      <Stack>
        <Stack class={directoryStyles.tight}>
          <Text class={directoryStyles.name}><ProjectName {entry} /></Text><Text
            class={directoryStyles.meta}
          >
            {entry.summary}
          </Text>
        </Stack><Flex class={directoryStyles.spread}>
          <Text class={directoryStyles.meta}>{entry.lead}</Text><ProjectStatus
            value={entry.status}
          />
        </Flex>
      </Stack>
    </CardPanel>
  </Card>
{/snippet}

<DirectoryFrame {title} description="Find projects by name, lead, or subject.">
  <DirectorySearch
    label="Search projects"
    value={query}
    onChange={setQuery}
    count={matches.length}
  /><DirectoryList
    {...{
      entries: matches,
      class: directoryStyles.grid,
      renderEntry: renderProject,
    }}
  />
</DirectoryFrame>
