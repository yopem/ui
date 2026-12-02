<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Wrap } from "@registry/providers/ark-ui-svelte/components/ui/wrap/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { List, ListItem } from "@registry/providers/ark-ui-svelte/components/ui/list/index"

  const messages = [
    { title: "Launch checklist", detail: "Avery assigned you a checklist." },
    { title: "Design review", detail: "Morgan invited you to a review." },
  ]

  const styles = {
    card: "yp-block-notification-02-card",
    muted: "yp-block-notification-02-muted",
    row: "yp-block-notification-02-row",
    compact: "yp-block-notification-02-compact",
    list: "yp-block-notification-02-list",
    item: "yp-block-notification-02-item",
    title: "yp-block-notification-02-title",
  }
</script>

<script lang="ts">
  let read = $state<string[]>([])

  const unread = $derived(messages.length - read.length)

  const markRead = (
    event: MouseEvent & { currentTarget: HTMLButtonElement },
  ) => {
    const title = event.currentTarget.value

    read = read.includes(title) ? read : [...read, title]
  }
</script>

<Card class={styles.card}>
  <CardPanel>
    <Stack>
      <Heading>Notification inbox</Heading><Text class={styles.muted}>
        Review and mark sample messages as read.
      </Text><output>{unread} unread</output><List class={styles.list}>
        {#each messages as { title, detail } (title)}
          {@const isRead = read.includes(title)}<ListItem class={styles.item}>
            <Wrap class={styles.row}>
              <Stack class={styles.compact}>
                <Text class={styles.title}>{title}</Text><Text
                  class={styles.muted}
                >
                  {detail}
                </Text>
              </Stack><Button
                data-block-hover="control"
                type="button"
                size="sm"
                variant="outline"
                aria-label={`${isRead ? "Read" : "Mark as read"}: ${title}`}
                aria-disabled={isRead}
                value={title}
                onclick={markRead}
              >
                {#if isRead}{"Read"}{:else}{"Mark as read"}{/if}
              </Button>
            </Wrap>
          </ListItem>
        {/each}
      </List>
    </Stack>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-notification-02-card) {
    margin-inline: auto;
    max-inline-size: 42rem;
  }

  :global(.yp-block-notification-02-muted) {
    color: var(--muted-foreground);
  }

  :global(.yp-block-notification-02-row) {
    justify-content: space-between;
    align-items: center;
  }

  :global(.yp-block-notification-02-compact) {
    gap: var(--spacing);
  }

  :global(.yp-block-notification-02-list) {
    list-style-type: none;
    margin: 0;
    padding: 0;
  }

  :global(.yp-block-notification-02-item) {
    border-block-start: 1px solid var(--border);
    padding-block: calc(var(--spacing) * 3);
  }

  :global(.yp-block-notification-02-title) {
    font-weight: 600;
  }
</style>
