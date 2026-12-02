<script module lang="ts">
  import BlockSelect from "./block-select.svelte"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Field, FieldLabel } from "@registry/providers/ark-ui-svelte/components/ui/field/index"
  import { Form } from "@registry/providers/ark-ui-svelte/components/ui/form/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Textarea } from "@registry/providers/ark-ui-svelte/components/ui/textarea/index"

  const availabilityOptions = [
    { value: "available", label: "Available" },
    { value: "focus", label: "Focus time" },
    { value: "away", label: "Away" },
  ]

  const styles = {
    layout: "yp-block-account-04-layout",
    muted: "yp-block-account-04-muted",
    action: "yp-block-account-04-action",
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
    <Heading>Availability</Heading><Text class={styles.muted}>
      Set an example away status and a short message.
    </Text>
  </Stack><Card>
    <CardPanel>
      <Form method="dialog" onsubmit={saveSettings} oninput={clearSaved}>
        <Stack>
          <Field>
            <FieldLabel for={`${id}-availability`}>
              Availability status
            </FieldLabel><BlockSelect
              id={`${id}-availability`}
              name="availability"
              defaultValue="available"
              options={availabilityOptions}
              onValueChange={clearSaved}
            />
          </Field><Field>
            <FieldLabel for={`${id}-message`}>
              Status message
            </FieldLabel><Textarea
              id={`${id}-message`}
              name="message"
              placeholder="Optional"
              rows={3}
              maxlength={120}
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
  :global(.yp-block-account-04-layout) {
    margin-inline: auto;
    max-inline-size: 52rem;
    align-items: start;
    gap: calc(var(--spacing) * 6);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  }

  :global(.yp-block-account-04-muted) {
    color: var(--muted-foreground);
  }

  :global(.yp-block-account-04-action) {
    align-self: start;
  }
</style>
