<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { HStack } from "@registry/providers/ark-ui-svelte/components/ui/hstack/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Mail as MailIcon, MapPin as MapPinIcon } from "@lucide/svelte"

  const styles = {
    card: "yp-block-profile-04-card",
    panel: "yp-block-profile-04-panel",
    identity: "yp-block-profile-04-identity",
    contact: "yp-block-profile-04-contact",
    icon: "yp-block-profile-04-icon",
    link: "yp-block-profile-04-link",
  }
</script>

<script lang="ts">
  let {
    name = "Sam Okafor",
    team = "Customer support",
    location = "London office",
    email = "sam@example.com",
  }: {
    name?: string
    team?: string
    location?: string
    email?: string
  } = $props()
</script>

<Card class={styles.card}>
  <CardPanel class={styles.panel}>
    <Stack class={styles.identity}>
      <Heading>{name}</Heading><Text>{team}</Text>
    </Stack><Grid class={styles.contact}>
      <HStack>
        <MailIcon aria-hidden="true" size={16} class={styles.icon} /><a
          data-block-hover="link"
          href={`mailto:${encodeURIComponent(email).replaceAll("%40", "@")}`}
          class={styles.link}
        >
          {email}
        </a>
      </HStack><HStack>
        <MapPinIcon aria-hidden="true" size={16} class={styles.icon} /><Text>
          {location}
        </Text>
      </HStack>
    </Grid>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-profile-04-card) {
    max-inline-size: 38rem;
    margin-inline: auto;
    overflow-wrap: anywhere;
  }

  :global(.yp-block-profile-04-panel) {
    padding-inline: 0;
    padding-block-start: 0;
    padding-block-end: 0;
  }

  :global(.yp-block-profile-04-identity) {
    background-color: var(--secondary);
    border-start-start-radius: calc(var(--radius) - 1px);
    border-start-end-radius: calc(var(--radius) - 1px);
    gap: var(--spacing);
    padding: calc(var(--spacing) * 6);
  }

  :global(.yp-block-profile-04-contact) {
    gap: calc(var(--spacing) * 4);
    padding: calc(var(--spacing) * 6);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  }

  :global(.yp-block-profile-04-icon) {
    color: var(--muted-foreground);
    flex-shrink: 0;
  }

  :global(.yp-block-profile-04-link) {
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }
</style>
