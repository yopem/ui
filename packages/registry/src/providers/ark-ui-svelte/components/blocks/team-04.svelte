<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Wrap } from "@registry/providers/ark-ui-svelte/components/ui/wrap/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { List, ListItem } from "@registry/providers/ark-ui-svelte/components/ui/list/index"

  const invitations = [
    { email: "jules@example.com", role: "Member", sent: "July 12" },
    { email: "imani@example.com", role: "Guest", sent: "July 10" },
  ]

  const styles = {
    card: "yp-block-team-04-card",
    list: "yp-block-team-04-list",
    row: "yp-block-team-04-row",
    cluster: "yp-block-team-04-cluster",
    address: "yp-block-team-04-address",
    detail: "yp-block-team-04-detail",
  }
</script>

<script lang="ts">
  let withdrawn = $state<readonly string[]>([])

  const toggleInvitation = (
    event: MouseEvent & { currentTarget: HTMLButtonElement },
  ) => {
    const email = event.currentTarget.value
    withdrawn = withdrawn.includes(email)
      ? withdrawn.filter((item) => item !== email)
      : [...withdrawn, email]
  }

  const pending = $derived(invitations.length - withdrawn.length)
</script>

<Card class={styles.card}>
  <CardPanel>
    <Stack>
      <Heading>Pending invitations</Heading><Text>
        Withdraw or restore sample invitations. This list does not contact
        anyone.
      </Text><output>
        {pending} pending {#if pending === 1}{"invitation"}{:else}{"invitations"}{/if}
      </output><List class={styles.list}>
        {#each invitations as { email, role, sent } (email)}
          {@const isWithdrawn = withdrawn.includes(email)}<ListItem>
            <Wrap class={styles.row}>
              <Stack class={styles.cluster}>
                <Text class={styles.address}>{email}</Text><Text
                  class={styles.detail}
                >
                  {role}· {#if isWithdrawn}{"Withdrawn"}{:else}{`Sent ${sent}`}{/if}
                </Text>
              </Stack><Button
                data-block-hover="control"
                variant="outline"
                size="sm"
                aria-label={`${isWithdrawn ? "Restore" : "Withdraw"} invitation for ${email}`}
                value={email}
                onclick={toggleInvitation}
              >
                {#if isWithdrawn}{"Restore"}{:else}{"Withdraw"}{/if}
              </Button>
            </Wrap>
          </ListItem>
        {/each}
      </List>
    </Stack>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-team-04-card) {
    margin-inline: auto;
    max-inline-size: 43rem;
  }

  :global(.yp-block-team-04-list) {
    list-style-type: none;
    margin: 0;
    padding: 0;
  }

  :global(.yp-block-team-04-row) {
    align-items: center;
    border-block-start: 1px solid var(--border);
    justify-content: space-between;
    padding-block: calc(var(--spacing) * 3);
  }

  :global(.yp-block-team-04-cluster) {
    gap: 0;
    overflow-wrap: anywhere;
  }

  :global(.yp-block-team-04-address) {
    font-weight: 600;
  }

  :global(.yp-block-team-04-detail) {
    color: var(--muted-foreground);
  }
</style>
