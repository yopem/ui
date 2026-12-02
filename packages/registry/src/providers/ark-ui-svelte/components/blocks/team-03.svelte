<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Wrap } from "@registry/providers/ark-ui-svelte/components/ui/wrap/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Fieldset } from "@registry/providers/ark-ui-svelte/components/ui/fieldset/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { List, ListItem } from "@registry/providers/ark-ui-svelte/components/ui/list/index"

  const roles = ["Owner", "Member", "Guest"] as const

  const permissions = {
    Owner: ["Manage workspace settings", "Invite members", "Edit projects"],
    Member: [
      "Create projects",
      "Edit shared projects",
      "Comment on shared work",
    ],
    Guest: ["View assigned projects", "Comment on assigned work"],
  }

  const styles = {
    layout: "yp-block-team-03-layout",
    name: "yp-block-team-03-name",
  }
</script>

<script lang="ts">
  let role = $state<(typeof roles)[number]>("Owner")

  const selectRole = (
    event: MouseEvent & { currentTarget: HTMLButtonElement },
  ) => {
    const option = roles.find((item) => item === event.currentTarget.value)

    if (option !== undefined) setRole(option)
  }

  function setRole(value: typeof role) {
    role = value
  }
</script>

<Grid class={styles.layout}>
  <Stack>
    <Heading>Role permissions</Heading><Text>
      Select a role to view its example permissions. This guide does not change
      anyone’s access.
    </Text><Fieldset aria-label="Team roles">
      <Wrap>
        {#each roles as option (option)}
          <Button
            data-block-hover="control"
            size="sm"
            variant={role === option ? "default" : "outline"}
            aria-pressed={role === option}
            value={option}
            onclick={selectRole}
          >
            {option}
          </Button>
        {/each}
      </Wrap>
    </Fieldset>
  </Stack><Card>
    <CardPanel>
      <Stack>
        <Text class={styles.name}>{role} permissions</Text><List>
          {#each permissions[role] as permission (permission)}
            <ListItem>{permission}</ListItem>
          {/each}
        </List>
      </Stack>
    </CardPanel>
  </Card>
</Grid>

<style>
  :global(.yp-block-team-03-layout) {
    align-items: start;
    gap: calc(var(--spacing) * 6);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
    margin-inline: auto;
    max-inline-size: 48rem;
  }

  :global(.yp-block-team-03-name) {
    font-weight: 600;
  }
</style>
