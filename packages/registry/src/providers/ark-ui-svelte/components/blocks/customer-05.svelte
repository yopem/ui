<script lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { CustomerDirectoryProps, CustomerEntry } from "./customer-shared"
  import CustomerHealth from "./customer-health.svelte"
  import { customerEntries } from "./customer-shared"
  import DirectoryEmpty from "./directory-empty.svelte"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectoryGroup from "./directory-group.svelte"
  import DirectoryTable from "./directory-table.svelte"
  import { directoryStyles, groupDirectory } from "./member-directory-shared"
  import "./member-directory-shared.css"

  const columns = [
    { label: "Account", render: renderName1 },
    {
      label: "Customer contact",
      render: renderContact2,
    },
    {
      label: "Health",
      render: renderItem1,
    },
  ]

  let {
    title = "Accounts by owner",
    entries = customerEntries,
  }: CustomerDirectoryProps = $props()

  const owners = $derived(groupDirectory(entries, (entry) => entry.owner))
</script>

{#snippet renderContact2(entry: CustomerEntry)}{entry.contact}{/snippet}

{#snippet renderName1(entry: CustomerEntry)}{entry.name}{/snippet}

{#snippet renderItem1(entry: CustomerEntry)}
  <CustomerHealth value={entry.health} />
{/snippet}

<DirectoryFrame {title} description="Check which accounts each owner manages.">
  {#if owners.length}<Stack>
      {#each owners as [owner, accounts] (owner)}
        <DirectoryGroup name={owner}>
          <Text class={directoryStyles.meta}>
            {accounts.length}{" "}{#if accounts.length === 1}{"account"}{:else}{"accounts"}{/if}
          </Text><DirectoryTable
            title={`Accounts managed by ${owner}`}
            entries={accounts}
            {columns}
          />
        </DirectoryGroup>
      {/each}
    </Stack>{:else}<DirectoryEmpty>No accounts.</DirectoryEmpty>{/if}
</DirectoryFrame>
