<script lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { ProjectDirectoryProps, ProjectEntry } from "./project-shared"
  import DirectoryDisclosure from "./directory-disclosure.svelte"
  import DirectoryEmpty from "./directory-empty.svelte"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectoryGroup from "./directory-group.svelte"
  import DirectoryLink from "./directory-link.svelte"
  import DirectoryList from "./directory-list.svelte"
  import { directoryStyles, groupDirectory } from "./member-directory-shared"
  import "./member-directory-shared.css"
  import { projectEntries } from "./project-shared"

  let {
    title = "Projects by lead",
    entries = projectEntries,
  }: ProjectDirectoryProps = $props()

  const leads = $derived(groupDirectory(entries, (entry) => entry.lead))
</script>

{#snippet renderProject(entry: ProjectEntry)}
  <DirectoryDisclosure name={entry.name}>
    <Text>{entry.summary}</Text><Text class={directoryStyles.meta}>
      Milestone: {entry.milestone}
    </Text>{#if entry.href}<Text>
        <DirectoryLink href={entry.href}>Open {entry.name}</DirectoryLink>
      </Text>{/if}
  </DirectoryDisclosure>
{/snippet}

<DirectoryFrame
  {title}
  description="Open a project to read its brief and milestone."
>
  {#if leads.length}<Stack>
      {#each leads as [lead, projects] (lead)}
        <DirectoryGroup name={lead}>
          <DirectoryList
            entries={projects}
            itemClass={directoryStyles.row}
            renderEntry={renderProject}
          />
        </DirectoryGroup>
      {/each}
    </Stack>{:else}<DirectoryEmpty>No projects.</DirectoryEmpty>{/if}
</DirectoryFrame>
