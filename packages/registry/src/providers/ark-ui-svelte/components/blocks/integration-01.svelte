<script module lang="ts">
  import { clsx } from "clsx"
  import BlockSelect from "./block-select.svelte"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Strong } from "@registry/providers/ark-ui-svelte/components/ui/strong/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Label } from "@registry/providers/ark-ui-svelte/components/ui/label/index"
  import { integrationStyles } from "./integration-shared"
  import "./integration-shared.css"

  const examples = [
    {
      id: "team-chat",
      name: "Team chat",
      category: "Communication",
      description: "Share release notices in a team channel.",
    },
    {
      id: "mailbox",
      name: "Shared mailbox",
      category: "Communication",
      description: "Route incoming requests to a shared mailbox.",
    },
    {
      id: "task-board",
      name: "Task board",
      category: "Planning",
      description: "Turn an approved request into a task.",
    },
    {
      id: "calendar",
      name: "Team calendar",
      category: "Planning",
      description: "Put confirmed milestones on a team calendar.",
    },
  ]

  const styles = {
    filters: "yp-block-integration-01-filters",
    cards: "yp-block-integration-01-cards",
  }
</script>

<script lang="ts">
  let {
    entries = examples,
  }: {
    entries?: readonly {
      id: string
      name: string
      category: string
      description: string
    }[]
  } = $props()

  const categoryId = $props.id()

  let category = $state("")

  const categories = $derived(
    new Set(["", ...entries.map((entry) => entry.category)]),
  )

  const categoryOptions = $derived(
    Array.from(categories, (value) => ({
      value,
      label: value || "All categories",
    })),
  )

  const activeCategory = $derived(categories.has(category) ? category : "")

  const visible = $derived(
    activeCategory
      ? entries.filter((entry) => entry.category === activeCategory)
      : entries,
  )

  const changeCategory = (value: string) => {
    setCategory(value)
  }

  function setCategory(value: typeof category) {
    category = value
  }
</script>

<Stack class={integrationStyles.root}>
  <Stack class={integrationStyles.tight}>
    <Heading>Explore integration options</Heading><Text
      class={integrationStyles.muted}
    >
      Browse integration ideas by category. This catalog does not connect to
      services.
    </Text>
  </Stack><Stack class={clsx(integrationStyles.tight, styles.filters)}>
    <Label for={categoryId}>Integration category</Label><BlockSelect
      id={categoryId}
      value={activeCategory}
      onValueChange={changeCategory}
      options={categoryOptions}
    />
  </Stack><output
    class={clsx(integrationStyles.muted, integrationStyles.small)}
  >
    {visible.length}{#if visible.length === 1}{"integration"}{:else}{"integrations"}{/if}
  </output><Grid class={styles.cards}>
    {#each visible as entry (entry.id)}
      <Stack class={clsx(integrationStyles.panel, integrationStyles.tight)}>
        <Text class={clsx(integrationStyles.small, integrationStyles.muted)}>
          {entry.category}
        </Text><Text><Strong>{entry.name}</Strong></Text><Text>
          {entry.description}
        </Text>
      </Stack>
    {/each}
  </Grid>
</Stack>

<style>
  :global(.yp-block-integration-01-filters) {
    max-inline-size: 16rem;
  }

  :global(.yp-block-integration-01-cards) {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
    gap: calc(var(--spacing) * 3);
  }
</style>
