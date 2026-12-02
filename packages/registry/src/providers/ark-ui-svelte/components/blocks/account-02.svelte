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
    layout: "yp-block-account-02-layout",
    muted: "yp-block-account-02-muted",
    action: "yp-block-account-02-action",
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

<Grid class={styles.layout}>
  <Stack>
    <Heading>Contact details</Heading><Text class={styles.muted}>
      Change where an example account receives messages.
    </Text>
  </Stack><Card>
    <CardPanel>
      <Form method="dialog" onsubmit={saveSettings} oninput={clearSaved}>
        <Stack>
          <Field>
            <FieldLabel for={`${id}-email`}>Contact email</FieldLabel><Input
              id={`${id}-email`}
              name="email"
              type="email"
              autocomplete="email"
              defaultValue="avery@example.com"
              required
            />
          </Field><Field>
            <FieldLabel for={`${id}-phone`}>Contact phone</FieldLabel><Input
              id={`${id}-phone`}
              name="phone"
              type="tel"
              autocomplete="tel"
              placeholder="Optional"
            />
          </Field><Button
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
    </CardPanel>
  </Card>
</Grid>

<style>
  :global(.yp-block-account-02-layout) {
    margin-inline: auto;
    max-inline-size: 52rem;
    align-items: start;
    gap: calc(var(--spacing) * 6);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  }

  :global(.yp-block-account-02-muted) {
    color: var(--muted-foreground);
  }

  :global(.yp-block-account-02-action) {
    align-self: start;
  }
</style>
