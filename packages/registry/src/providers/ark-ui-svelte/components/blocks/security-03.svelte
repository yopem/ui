<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Wrap } from "@registry/providers/ark-ui-svelte/components/ui/wrap/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Fieldset } from "@registry/providers/ark-ui-svelte/components/ui/fieldset/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { List, ListItem } from "@registry/providers/ark-ui-svelte/components/ui/list/index"

  const events = [
    {
      id: "new-device",
      type: "Sign-ins",
      title: "New device signed in",
      detail: "Chrome on macOS · June 21",
    },
    {
      id: "updated-email",
      type: "Account changes",
      title: "Recovery email updated",
      detail: "Account settings · June 18",
    },
    {
      id: "known-device",
      type: "Sign-ins",
      title: "Known device signed in",
      detail: "Safari on iPhone · June 16",
    },
  ]

  const filters = ["All events", "Sign-ins", "Account changes"] as const

  const styles = {
    itemTitle: "yp-block-security-03-item-title",
    card: "yp-block-security-03-card",
    timeline: "yp-block-security-03-timeline",
    date: "yp-block-security-03-date",
  }
</script>

<script lang="ts">
  let filter = $state<(typeof filters)[number]>("All events")

  const visibleEvents = $derived(
    events.filter((event) => filter === "All events" || event.type === filter),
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

<Card class={styles.card}>
  <CardPanel>
    <Stack>
      <Heading>Account activity</Heading><Fieldset
        aria-label="Filter account activity"
      >
        <Wrap>
          {#each filters as option (option)}
            <Button
              data-block-hover="control"
              variant={filter === option ? "default" : "outline"}
              size="sm"
              aria-pressed={filter === option}
              value={option}
              onclick={selectFilter}
            >
              {option}
            </Button>
          {/each}
        </Wrap>
      </Fieldset><output>
        {visibleEvents.length}{" "}{#if visibleEvents.length === 1}{"event"}{:else}{"events"}{/if}
      </output><List class={styles.timeline}>
        {#each visibleEvents as { id, title, detail } (id)}
          <ListItem>
            <Text class={styles.itemTitle}>{title}</Text><Text
              class={styles.date}
            >
              {detail}
            </Text>
          </ListItem>
        {/each}
      </List>
    </Stack>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-security-03-item-title) {
    font-weight: 600;
  }

  :global(.yp-block-security-03-card) {
    margin-inline: auto;
    max-inline-size: 40rem;
  }

  :global(.yp-block-security-03-timeline) {
    border-inline-start: 2px solid var(--border);
    display: grid;
    gap: calc(var(--spacing) * 4);
    list-style-type: none;
    margin: 0;
    padding-inline-start: calc(var(--spacing) * 4);
  }

  :global(.yp-block-security-03-date) {
    color: var(--muted-foreground);
  }
</style>
