<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Wrap } from "@registry/providers/ark-ui-svelte/components/ui/wrap/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { List, ListItem } from "@registry/providers/ark-ui-svelte/components/ui/list/index"

  const sessions = [
    {
      device: "Chrome on macOS",
      location: "Current session · San Francisco",
      current: true,
    },
    {
      device: "Safari on iPhone",
      location: "Last active yesterday · San Jose",
      current: false,
    },
    {
      device: "Firefox on Windows",
      location: "Last active June 12 · Oakland",
      current: false,
    },
  ]

  const styles = {
    cluster: "yp-block-security-01-cluster",
    itemTitle: "yp-block-security-01-item-title",
    card: "yp-block-security-01-card",
    list: "yp-block-security-01-list",
    row: "yp-block-security-01-row",
    muted: "yp-block-security-01-muted",
  }
</script>

<script lang="ts">
  let ended = $state<readonly string[]>([])

  const lastEnded = $derived(ended.at(-1))

  const endSession = (
    event: MouseEvent & { currentTarget: HTMLButtonElement },
  ) => {
    const device = event.currentTarget.value
    ended = ended.includes(device) ? ended : [...ended, device]
  }
</script>

<Card class={styles.card}>
  <CardPanel>
    <Stack>
      <Heading>Active sessions</Heading><Text>
        Review devices in this example. Ending a session does not sign anyone
        out.
      </Text><List class={styles.list}>
        {#each sessions as { device, location, current } (device)}
          {@const isEnded = ended.includes(device)}<ListItem>
            <Wrap class={styles.row}>
              <Stack class={styles.cluster}>
                <Text class={styles.itemTitle}>{device}</Text><Text
                  class={styles.muted}
                >
                  {location}
                </Text>
              </Stack>{#if current}{:else}<Button
                  data-block-hover="control"
                  aria-disabled={isEnded}
                  aria-label={`${isEnded ? "Ended session on" : "End session on"} ${device}`}
                  variant="outline"
                  size="sm"
                  value={device}
                  onclick={endSession}
                >
                  {#if isEnded}{"Ended"}{:else}{"End session"}{/if}
                </Button>{/if}
            </Wrap>
          </ListItem>
        {/each}
      </List><output>
        {#if lastEnded}{`Demo session ended on ${lastEnded}.`}{/if}
      </output>
    </Stack>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-security-01-cluster) {
    gap: 0;
  }

  :global(.yp-block-security-01-item-title) {
    font-weight: 600;
  }

  :global(.yp-block-security-01-card) {
    margin-inline: auto;
    max-inline-size: 42rem;
  }

  :global(.yp-block-security-01-list) {
    list-style-type: none;
    margin: 0;
    padding: 0;
  }

  :global(.yp-block-security-01-row) {
    border-block-start: 1px solid var(--border);
    justify-content: space-between;
    padding-block: calc(var(--spacing) * 3);
  }

  :global(.yp-block-security-01-muted) {
    color: var(--muted-foreground);
  }
</style>
