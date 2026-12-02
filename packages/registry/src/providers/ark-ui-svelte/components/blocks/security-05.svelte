<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"

  const methods = [
    {
      id: "passkey",
      name: "Passkey",
      summary: "Use the screen lock on your device.",
      details:
        "A passkey can be available on other devices through your password manager.",
    },
    {
      id: "app",
      name: "Authenticator app",
      summary: "Use a one-time code from your app.",
      details:
        "An authenticator app can show codes offline. Keep access to your app when you replace a device.",
    },
  ]

  const styles = {
    itemTitle: "yp-block-security-05-item-title",
    layout: "yp-block-security-05-layout",
    methods: "yp-block-security-05-methods",
    action: "yp-block-security-05-action",
  }
</script>

<script lang="ts">
  const id = $props.id()

  let expanded = $state<string | null>(null)

  const toggleMethod = (
    event: MouseEvent & { currentTarget: HTMLButtonElement },
  ) => {
    const methodId = event.currentTarget.value
    expanded = expanded === methodId ? null : methodId
  }
</script>

<Stack class={styles.layout}>
  <Heading>Verification methods</Heading><Text>
    Compare two ways to verify a sign-in. This guide does not enroll a device.
  </Text><Grid class={styles.methods}>
    {#each methods as method (method.id)}
      <Card>
        <CardPanel>
          <Stack>
            <Text class={styles.itemTitle}>{method.name}</Text><Text>
              {method.summary}
            </Text><Button
              data-block-hover="control"
              aria-expanded={expanded === method.id}
              aria-controls={`${id}-${method.id}`}
              aria-label={`${expanded === method.id ? "Hide" : "Show"} details for ${method.name}`}
              variant="outline"
              value={method.id}
              onclick={toggleMethod}
              class={styles.action}
            >
              {#if expanded === method.id}{"Hide details"}{:else}{"Show details"}{/if}
            </Button><Text
              id={`${id}-${method.id}`}
              hidden={expanded !== method.id}
            >
              {method.details}
            </Text>
          </Stack>
        </CardPanel>
      </Card>
    {/each}
  </Grid>
</Stack>

<style>
  :global(.yp-block-security-05-item-title) {
    font-weight: 600;
  }

  :global(.yp-block-security-05-layout) {
    margin-inline: auto;
    max-inline-size: 48rem;
  }

  :global(.yp-block-security-05-methods) {
    align-items: start;
    gap: calc(var(--spacing) * 4);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  }

  :global(.yp-block-security-05-action) {
    align-self: start;
  }
</style>
