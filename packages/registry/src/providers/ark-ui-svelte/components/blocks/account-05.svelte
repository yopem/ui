<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Wrap } from "@registry/providers/ark-ui-svelte/components/ui/wrap/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Form } from "@registry/providers/ark-ui-svelte/components/ui/form/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Switch } from "@registry/providers/ark-ui-svelte/components/ui/switch/index"

  const styles = {
    card: "yp-block-account-05-card",
    muted: "yp-block-account-05-muted",
    action: "yp-block-account-05-action",
    row: "yp-block-account-05-row",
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

<Card class={styles.card}>
  <CardPanel>
    <Stack>
      <Heading>Directory visibility</Heading><Text class={styles.muted}>
        Choose which profile details appear in an example directory.
      </Text><Form method="dialog" onsubmit={saveSettings} oninput={clearSaved}>
        <Stack>
          <Wrap class={styles.row}>
            <Text>Show my profile in the directory</Text><Switch
              data-block-hover="control"
              name="directory"
              aria-label="Show my profile in the directory"
              defaultChecked
            />
          </Wrap><Wrap class={styles.row}>
            <Text>Show my contact email</Text><Switch
              data-block-hover="control"
              name="email"
              aria-label="Show my contact email"
            />
          </Wrap><Button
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
  :global(.yp-block-account-05-card) {
    margin-inline: auto;
    max-inline-size: 42rem;
  }

  :global(.yp-block-account-05-muted) {
    color: var(--muted-foreground);
  }

  :global(.yp-block-account-05-action) {
    align-self: start;
  }

  :global(.yp-block-account-05-row) {
    justify-content: space-between;
    align-items: center;
  }
</style>
