<script lang="ts">
  import type { CustomerDirectoryProps, CustomerEntry } from "./customer-shared"
  import CustomerHealth from "./customer-health.svelte"
  import { customerEntries } from "./customer-shared"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectorySearch from "./directory-search.svelte"
  import { matchesDirectory } from "./member-directory-shared"
  import "./member-directory-shared.css"
  import DirectoryTable from "./directory-table.svelte"

  const columns = [
    { label: "Account", render: renderName1 },
    { label: "Plan", render: renderPlan2 },
    {
      label: "Health",
      render: renderItem1,
    },
  ]

  let {
    title = "Customer accounts",
    entries = customerEntries,
  }: CustomerDirectoryProps = $props()

  let query = $state("")

  const matches = $derived(
    entries.filter(({ name, plan }) => matchesDirectory(query, name, plan)),
  )

  function setQuery(value: typeof query) {
    query = value
  }
</script>

{#snippet renderPlan2(entry: CustomerEntry)}{entry.plan}{/snippet}

{#snippet renderName1(entry: CustomerEntry)}{entry.name}{/snippet}

{#snippet renderItem1(entry: CustomerEntry)}
  <CustomerHealth value={entry.health} />
{/snippet}

<DirectoryFrame {title} description="Find accounts by name or plan.">
  <DirectorySearch
    label="Search accounts"
    value={query}
    onChange={setQuery}
    count={matches.length}
  /><DirectoryTable {...{ title, entries: matches, columns }} />
</DirectoryFrame>
