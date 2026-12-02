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
    layout: "yp-block-billing-04-layout",
    action: "yp-block-billing-04-action",
  }
</script>

<script lang="ts">
  const id = $props.id()

  let saved = $state(false)

  const saveContact = (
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
    <Heading>Billing contact</Heading><Text>
      Enter an example contact for invoices. This form does not send or store
      the details.
    </Text>
  </Stack><Card>
    <CardPanel>
      <Form method="dialog" onsubmit={saveContact} oninput={clearSaved}>
        <Stack>
          <Field>
            <FieldLabel for={`${id}-company`}>Company name</FieldLabel><Input
              id={`${id}-company`}
              name="organization"
              defaultValue="Studio North"
              required
            />
          </Field><Field>
            <FieldLabel for={`${id}-email`}>Billing email</FieldLabel><Input
              id={`${id}-email`}
              name="email"
              type="email"
              defaultValue="billing@example.com"
              required
            />
          </Field><Button
            data-block-hover="control"
            type="submit"
            class={styles.action}
          >
            Preview contact update
          </Button><output>
            {#if saved}{"Contact update previewed. Nothing was sent."}{/if}
          </output>
        </Stack>
      </Form>
    </CardPanel>
  </Card>
</Grid>

<style>
  :global(.yp-block-billing-04-layout) {
    align-items: start;
    gap: calc(var(--spacing) * 6);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
    margin-inline: auto;
    max-inline-size: 48rem;
  }

  :global(.yp-block-billing-04-action) {
    align-self: start;
  }
</style>
