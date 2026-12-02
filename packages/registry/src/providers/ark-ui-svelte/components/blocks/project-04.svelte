<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { ProjectDirectoryProps, ProjectEntry } from "./project-shared"
  import DirectoryEmpty from "./directory-empty.svelte"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectoryTable from "./directory-table.svelte"
  import { directoryStyles } from "./member-directory-shared"
  import "./member-directory-shared.css"
  import ProjectName from "./project-name.svelte"
  import ProjectStatus from "./project-status.svelte"
  import { projectEntries } from "./project-shared"

  const styles = {
    progress: "yp-block-project-04-progress",
  }
</script>

<script lang="ts">
  const columns = [
    {
      label: "Project",
      render: renderItem1,
    },
    {
      label: "Stage",
      render: renderItem2,
    },
    {
      label: "Progress",
      render: renderItem3,
    },
  ]

  let {
    title = "Project progress",
    entries = projectEntries,
  }: ProjectDirectoryProps = $props()
</script>

{#snippet renderItem1(entry: ProjectEntry)}
  <ProjectName {entry} />
{/snippet}

{#snippet renderItem2(entry: ProjectEntry)}
  <ProjectStatus value={entry.status} />
{/snippet}

{#snippet renderItem3(entry: ProjectEntry)}
  <Stack class={directoryStyles.tight}>
    <Text aria-hidden="true" class={directoryStyles.meta}>
      {entry.progress}%
    </Text><progress
      aria-label={`${entry.name} progress`}
      max={100}
      value={entry.progress}
      class={styles.progress}
    ></progress>
  </Stack>
{/snippet}

<DirectoryFrame
  {title}
  description="Compare completion across the project portfolio."
>
  {#if entries.length}<DirectoryTable
      {title}
      {entries}
      {columns}
    />{:else}<DirectoryEmpty>No projects.</DirectoryEmpty>{/if}
</DirectoryFrame>

<style>
  :global(.yp-block-project-04-progress) {
    accent-color: var(--accent-solid);
    block-size: 0.875rem;
    inline-size: 100%;
  }
</style>
