<script lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import type { MemberDirectoryProps, MemberEntry } from "./member-shared"
  import DirectoryEmpty from "./directory-empty.svelte"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectoryGroup from "./directory-group.svelte"
  import DirectoryList from "./directory-list.svelte"
  import { directoryStyles, groupDirectory } from "./member-directory-shared"
  import "./member-directory-shared.css"
  import MemberContact from "./member-contact.svelte"
  import { memberEntries } from "./member-shared"

  let {
    title = "Teams by department",
    entries = memberEntries,
  }: MemberDirectoryProps = $props()

  const departments = $derived(
    groupDirectory(entries, (entry) => entry.department),
  )
</script>

{#snippet renderMember(entry: MemberEntry)}
  <Text class={directoryStyles.name}>{entry.name}</Text><Text
    class={directoryStyles.meta}
  >
    {entry.role}
  </Text><MemberContact {entry} />
{/snippet}

<DirectoryFrame {title} description="Find who to contact in each department.">
  {#if departments.length}<Grid class={directoryStyles.grid}>
      {#each departments as [department, members] (department)}
        <Card>
          <CardPanel>
            <DirectoryGroup name={department}>
              <DirectoryList
                entries={members}
                itemClass={directoryStyles.row}
                renderEntry={renderMember}
              />
            </DirectoryGroup>
          </CardPanel>
        </Card>
      {/each}
    </Grid>{:else}<DirectoryEmpty>No members.</DirectoryEmpty>{/if}
</DirectoryFrame>
