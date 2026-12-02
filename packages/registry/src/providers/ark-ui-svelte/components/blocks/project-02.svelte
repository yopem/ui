<script lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import type { ProjectDirectoryProps, ProjectEntry } from "./project-shared"
  import DirectoryEmpty from "./directory-empty.svelte"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectoryGroup from "./directory-group.svelte"
  import { directoryStyles } from "./member-directory-shared"
  import "./member-directory-shared.css"
  import ProjectName from "./project-name.svelte"
  import { projectEntries, projectStatuses } from "./project-shared"
  import DirectoryList from "./directory-list.svelte"

  let {
    title = "Projects by stage",
    entries = projectEntries,
  }: ProjectDirectoryProps = $props()
</script>

{#snippet renderProject(entry: ProjectEntry)}
  <Text class={directoryStyles.name}><ProjectName {entry} /></Text><Text
    class={directoryStyles.meta}
  >
    Lead: {entry.lead}
  </Text>
{/snippet}

<DirectoryFrame
  {title}
  description="See which projects are planned, in progress, or complete."
>
  {#if entries.length}<Grid class={directoryStyles.grid}>
      {#each projectStatuses as status (status)}
        {@const projects = entries.filter(
          (project) => project.status === status,
        )}<Card>
          <CardPanel>
            <DirectoryGroup name={status}>
              {#if projects.length}<DirectoryList
                  {...{
                    entries: projects,
                    itemClass: directoryStyles.row,
                    renderEntry: renderProject,
                  }}
                />{:else}<DirectoryEmpty>
                  No projects in this stage.
                </DirectoryEmpty>{/if}
            </DirectoryGroup>
          </CardPanel>
        </Card>
      {/each}
    </Grid>{:else}<DirectoryEmpty>No projects.</DirectoryEmpty>{/if}
</DirectoryFrame>
