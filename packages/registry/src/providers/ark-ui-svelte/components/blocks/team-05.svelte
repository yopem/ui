<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { List, ListItem } from "@registry/providers/ark-ui-svelte/components/ui/list/index"
  import { Users as UsersIcon } from "@lucide/svelte"

  const groups = [
    { name: "Design", members: ["Avery Morgan", "Mina Park"] },
    { name: "Engineering", members: ["Alex Chen", "Jules Roy", "Imani Patel"] },
    { name: "Operations", members: ["Mina Park"] },
  ]

  const styles = {
    layout: "yp-block-team-05-layout",
    groups: "yp-block-team-05-groups",
    name: "yp-block-team-05-name",
    action: "yp-block-team-05-action",
  }
</script>

<script lang="ts">
  const id = $props.id()

  let open = $state<readonly string[]>([])

  const toggleGroup = (
    event: MouseEvent & { currentTarget: HTMLButtonElement },
  ) => {
    const name = event.currentTarget.value
    open = open.includes(name)
      ? open.filter((item) => item !== name)
      : [...open, name]
  }
</script>

<Stack class={styles.layout}>
  <Heading>Team groups</Heading><Text>
    Open a group to view the people in it.
  </Text><Grid class={styles.groups}>
    {#each groups as { name, members }, index (name)}
      {@const expanded = open.includes(name)}
      {@const rosterId = `${id}-${index}`}<Card>
        <CardPanel>
          <Stack>
            <UsersIcon size={20} aria-hidden="true" /><Text class={styles.name}>
              {name}
            </Text><Text>
              {members.length}{" "}{#if members.length === 1}{"member"}{:else}{"members"}{/if}
            </Text><Button
              data-block-hover="control"
              variant="outline"
              size="sm"
              aria-label={`${expanded ? "Hide" : "Show"} members for ${name}`}
              aria-expanded={expanded}
              aria-controls={rosterId}
              value={name}
              onclick={toggleGroup}
              class={styles.action}
            >
              {#if expanded}{"Hide members"}{:else}{"Show members"}{/if}
            </Button><List id={rosterId} hidden={!expanded}>
              {#each members as member (member)}
                <ListItem>{member}</ListItem>
              {/each}
            </List>
          </Stack>
        </CardPanel>
      </Card>
    {/each}
  </Grid>
</Stack>

<style>
  :global(.yp-block-team-05-layout) {
    margin-inline: auto;
    max-inline-size: 48rem;
  }

  :global(.yp-block-team-05-groups) {
    align-items: start;
    gap: calc(var(--spacing) * 4);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  }

  :global(.yp-block-team-05-name) {
    font-weight: 600;
  }

  :global(.yp-block-team-05-action) {
    align-self: start;
  }
</style>
