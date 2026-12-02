<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { ProjectDirectoryProps, ProjectEntry } from "./project-shared"
  import DirectoryDate from "./directory-date.svelte"
  import DirectoryEmpty from "./directory-empty.svelte"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectoryList from "./directory-list.svelte"
  import { directoryStyles } from "./member-directory-shared"
  import "./member-directory-shared.css"
  import ProjectName from "./project-name.svelte"
  import { projectEntries } from "./project-shared"

  const styles = {
    event: "yp-block-project-03-event",
  }
</script>

<script lang="ts">
  let {
    title = "Project deadlines",
    entries = projectEntries,
  }: ProjectDirectoryProps = $props()

  const upcoming = $derived(
    entries
      .filter((entry) => entry.status !== "Complete")
      .sort((first, second) => first.dueDate.localeCompare(second.dueDate)),
  )
</script>

{#snippet renderProject(entry: ProjectEntry)}
  <Grid class={styles.event}>
    <Text class={directoryStyles.meta}>
      <DirectoryDate value={entry.dueDate} />
    </Text><Stack class={directoryStyles.tight}>
      <Text class={directoryStyles.name}><ProjectName {entry} /></Text><Text
        class={directoryStyles.meta}
      >
        Lead: {entry.lead}
      </Text>
    </Stack>
  </Grid>
{/snippet}

<DirectoryFrame
  {title}
  description="Review due dates for projects that are not complete."
>
  {#if upcoming.length}<DirectoryList
      entries={upcoming}
      itemClass={directoryStyles.row}
      renderEntry={renderProject}
    />{:else}<DirectoryEmpty>No open project deadlines.</DirectoryEmpty>{/if}
</DirectoryFrame>

<style>
  :global(.yp-block-project-03-event) {
    gap: calc(var(--spacing) * 2);
    grid-template-columns: minmax(0, 1fr);
  }

  @media (min-width: 480px) {
    :global(.yp-block-project-03-event) {
      grid-template-columns: 8rem minmax(0, 1fr);
    }
  }
</style>
