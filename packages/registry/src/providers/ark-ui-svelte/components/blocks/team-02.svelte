<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Field, FieldLabel } from "@registry/providers/ark-ui-svelte/components/ui/field/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Input } from "@registry/providers/ark-ui-svelte/components/ui/input/index"

  const people = [
    { name: "Avery Morgan", email: "avery@example.com", role: "Owner" },
    { name: "Alex Chen", email: "alex@example.com", role: "Member" },
    { name: "Mina Park", email: "mina@example.com", role: "Guest" },
  ]

  const styles = {
    layout: "yp-block-team-02-layout",
    directory: "yp-block-team-02-directory",
    name: "yp-block-team-02-name",
    email: "yp-block-team-02-email",
  }
</script>

<script lang="ts">
  const inputId = $props.id()

  let query = $state("")

  const search = $derived(query.trim().toLowerCase())

  const results = $derived(
    people.filter(({ name, email, role }) =>
      `${name} ${email} ${role}`.toLowerCase().includes(search),
    ),
  )

  const changeQuery = (event: Event & { currentTarget: HTMLInputElement }) => {
    setQuery(event.currentTarget.value)
  }

  function setQuery(value: typeof query) {
    query = value
  }
</script>

<Stack class={styles.layout}>
  <Heading>Team directory</Heading><Field>
    <FieldLabel for={inputId}>
      Search members by name, email, or role
    </FieldLabel><Input
      id={inputId}
      type="search"
      value={query}
      oninput={changeQuery}
    />
  </Field><output>
    {#if results.length === 0}{"No members match your search."}{:else}{`${results.length} ${results.length === 1 ? "member" : "members"}`}{/if}
  </output><Grid class={styles.directory}>
    {#each results as { name, email, role } (email)}
      <Card>
        <CardPanel>
          <Text class={styles.name}>{name}</Text><Text class={styles.email}>
            {email}
          </Text><Text>{role}</Text>
        </CardPanel>
      </Card>
    {/each}
  </Grid>
</Stack>

<style>
  :global(.yp-block-team-02-layout) {
    margin-inline: auto;
    max-inline-size: 48rem;
  }

  :global(.yp-block-team-02-directory) {
    gap: calc(var(--spacing) * 3);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  }

  :global(.yp-block-team-02-name) {
    font-weight: 600;
  }

  :global(.yp-block-team-02-email) {
    color: var(--muted-foreground);
    overflow-wrap: anywhere;
  }
</style>
