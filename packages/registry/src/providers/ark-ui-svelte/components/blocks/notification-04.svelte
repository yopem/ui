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
    layout: "yp-block-notification-04-layout",
    muted: "yp-block-notification-04-muted",
    action: "yp-block-notification-04-action",
  }
</script>

<script lang="ts">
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
    <Heading>Quiet hours</Heading><Text class={styles.muted}>
      Set a local time range to pause example notifications.
    </Text>
  </Stack><Card>
    <CardPanel>
      <Form method="dialog" onsubmit={saveSettings} oninput={clearSaved}>
        <Stack>
          <Field>
            <FieldLabel>Start time</FieldLabel><Input
              name="start"
              type="time"
              defaultValue="21:00"
              required
            />
          </Field><Field>
            <FieldLabel>End time</FieldLabel><Input
              name="end"
              type="time"
              defaultValue="08:00"
              required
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
  :global(.yp-block-notification-04-layout) {
    margin-inline: auto;
    max-inline-size: 52rem;
    align-items: start;
    gap: calc(var(--spacing) * 6);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  }

  :global(.yp-block-notification-04-muted) {
    color: var(--muted-foreground);
  }

  :global(.yp-block-notification-04-action) {
    align-self: start;
  }
</style>
