<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Field, FieldLabel } from "@registry/providers/ark-ui-svelte/components/ui/field/index"
  import { Form } from "@registry/providers/ark-ui-svelte/components/ui/form/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Input } from "@registry/providers/ark-ui-svelte/components/ui/input/index"

  const styles = {
    card: "yp-block-account-01-card",
    muted: "yp-block-account-01-muted",
    action: "yp-block-account-01-action",
    fields: "yp-block-account-01-fields",
  }
</script>

<script lang="ts">
  const id = $props.id()

  let saved = $state(false)

  const saveSettings = (
    event: SubmitEvent & { currentTarget: HTMLFormElement },
  ) => {
    event.preventDefault()
    setSaved(true)
  }

  const clearSaved = () => setSaved(false)

  function setSaved(value: typeof saved) {
    saved = value
  }
</script>

<Card class={styles.card}>
  <CardPanel>
    <Stack>
      <Heading>Profile details</Heading><Text class={styles.muted}>
        Change the name and role in an example profile.
      </Text><Form method="dialog" onsubmit={saveSettings} oninput={clearSaved}>
        <Stack>
          <Grid class={styles.fields}>
            <Field>
              <FieldLabel for={`${id}-display-name`}>
                Display name
              </FieldLabel><Input
                id={`${id}-display-name`}
                name="display-name"
                autocomplete="name"
                defaultValue="Avery Morgan"
                required
                maxlength={80}
              />
            </Field><Field>
              <FieldLabel for={`${id}-job-title`}>Job title</FieldLabel><Input
                id={`${id}-job-title`}
                name="job-title"
                autocomplete="organization-title"
                defaultValue="Design lead"
                maxlength={80}
              />
            </Field>
          </Grid><Button
            data-block-hover="control"
            type="submit"
            class={styles.action}
          >
            Save preview
          </Button><output>
            {#if saved}{"Preview saved. No account data changed."}{/if}
          </output>
        </Stack>
      </Form>
    </Stack>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-account-01-card) {
    margin-inline: auto;
    max-inline-size: 42rem;
  }

  :global(.yp-block-account-01-muted) {
    color: var(--muted-foreground);
  }

  :global(.yp-block-account-01-action) {
    align-self: start;
  }

  :global(.yp-block-account-01-fields) {
    gap: calc(var(--spacing) * 4);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  }
</style>
