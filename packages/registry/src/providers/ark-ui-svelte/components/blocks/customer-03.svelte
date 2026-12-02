<script module lang="ts">
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import {
    Fieldset,
    FieldsetLegend,
  } from "@registry/providers/ark-ui-svelte/components/ui/fieldset/index"
  import type { CustomerDirectoryProps, CustomerEntry } from "./customer-shared"
  import CustomerHealth from "./customer-health.svelte"
  import { customerEntries } from "./customer-shared"
  import DirectoryFrame from "./directory-frame.svelte"
  import DirectoryStatus from "./directory-status.svelte"
  import { directoryStyles } from "./member-directory-shared"
  import "./member-directory-shared.css"
  import DirectoryList from "./directory-list.svelte"

  const filters = [
    "All accounts",
    "Needs attention",
    "Onboarding",
    "Healthy",
  ] as const satisfies readonly (CustomerEntry["health"] | "All accounts")[]
</script>

<script lang="ts">
  let {
    title = "Account health",
    entries = customerEntries,
  }: CustomerDirectoryProps = $props()

  let filter = $state<(typeof filters)[number]>("All accounts")

  const accounts = $derived(
    filter === "All accounts"
      ? entries
      : entries.filter((entry) => entry.health === filter),
  )

  const selectFilter = (
    event: MouseEvent & { currentTarget: HTMLButtonElement },
  ) => {
    const option = filters.find((item) => item === event.currentTarget.value)

    if (option !== undefined) setFilter(option)
  }

  function setFilter(value: typeof filter) {
    filter = value
  }
</script>

{#snippet renderCustomer(entry: CustomerEntry)}
  <Card>
    <CardPanel>
      <Stack class={directoryStyles.tight}>
        <Text class={directoryStyles.name}>{entry.name}</Text><Text
          class={directoryStyles.meta}
        >
          Owner: {entry.owner}
        </Text><Flex><CustomerHealth value={entry.health} /></Flex>
      </Stack>
    </CardPanel>
  </Card>
{/snippet}

<DirectoryFrame
  {title}
  description="Filter accounts by health to plan follow-up work."
>
  <Fieldset>
    <FieldsetLegend>Account health filters</FieldsetLegend><Flex
      class={directoryStyles.wrap}
    >
      {#each filters as option (option)}
        <Button
          data-block-hover="control"
          type="button"
          size="sm"
          variant={option === filter ? "default" : "outline"}
          aria-pressed={option === filter}
          value={option}
          onclick={selectFilter}
        >
          {option}
        </Button>
      {/each}
    </Flex>
  </Fieldset><DirectoryStatus>
    {#if accounts.length === 0}{"No accounts in this view."}{:else}{`${accounts.length} ${accounts.length === 1 ? "account" : "accounts"}.`}{/if}
  </DirectoryStatus><DirectoryList
    {...{
      entries: accounts,
      class: directoryStyles.grid,
      renderEntry: renderCustomer,
    }}
  />
</DirectoryFrame>
