<script module lang="ts">
  import BlockSelect from "./block-select.svelte"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Field, FieldLabel } from "@registry/providers/ark-ui-svelte/components/ui/field/index"
  import { Form } from "@registry/providers/ark-ui-svelte/components/ui/form/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"

  const languageOptions = [
    { value: "en", label: "English" },
    { value: "es", label: "Spanish" },
    { value: "fr", label: "French" },
  ]

  const timeZoneOptions = [
    { value: "America/Los_Angeles", label: "Los Angeles" },
    { value: "Europe/Paris", label: "Paris" },
    { value: "UTC", label: "UTC" },
  ]

  const styles = {
    card: "yp-block-account-03-card",
    muted: "yp-block-account-03-muted",
    action: "yp-block-account-03-action",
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
      <Heading>Language and region</Heading><Text class={styles.muted}>
        Choose how an example account displays dates and times.
      </Text><Form method="dialog" onsubmit={saveSettings}>
        <Stack>
          <Field>
            <FieldLabel for={`${id}-language`}>Language</FieldLabel><BlockSelect
              id={`${id}-language`}
              name="language"
              defaultValue="en"
              options={languageOptions}
              onValueChange={clearSaved}
            />
          </Field><Field>
            <FieldLabel for={`${id}-time-zone`}>
              Time zone
            </FieldLabel><BlockSelect
              id={`${id}-time-zone`}
              name="time-zone"
              defaultValue="America/Los_Angeles"
              options={timeZoneOptions}
              onValueChange={clearSaved}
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
    </Stack>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-account-03-card) {
    margin-inline: auto;
    max-inline-size: 42rem;
  }

  :global(.yp-block-account-03-muted) {
    color: var(--muted-foreground);
  }

  :global(.yp-block-account-03-action) {
    align-self: start;
  }
</style>
