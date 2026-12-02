<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"

  const styles = {
    page: "yp-block-profile-03-page",
    name: "yp-block-profile-03-name",
    detail: "yp-block-profile-03-detail",
    link: "yp-block-profile-03-link",
    work: "yp-block-profile-03-work",
  }
</script>

<script lang="ts">
  let {
    name = "Jules Rivera",
    specialty = "Independent photographer",
    location = "New Mexico",
    bio = "I photograph the places people work and the things they make by hand.",
    portfolioHref,
  }: {
    name?: string
    specialty?: string
    location?: string
    bio?: string
    portfolioHref?: string
  } = $props()
</script>

<Grid class={styles.page}>
  <Stack>
    <Text>{specialty}</Text><Heading class={styles.name}>{name}</Heading><Text
      class={styles.detail}
    >
      {location}
    </Text>
  </Stack><Stack class={styles.work}>
    <Text>{bio}</Text>{#if portfolioHref}<a
        data-block-hover="link"
        href={portfolioHref}
        class={styles.link}
      >
        View portfolio
      </a>{/if}
  </Stack>
</Grid>

<style>
  :global(.yp-block-profile-03-page) {
    background-color: var(--muted);
    border-radius: var(--radius);
    gap: calc(var(--spacing) * 10);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
    margin-inline: auto;
    max-inline-size: 54rem;
    overflow-wrap: anywhere;
    padding: clamp(1rem, 5vw, 3rem);
  }

  :global(.yp-block-profile-03-name) {
    font-size: clamp(2.25rem, 6vw, 4rem);
    line-height: 1.05;
  }

  :global(.yp-block-profile-03-detail) {
    color: var(--muted-foreground);
  }

  :global(.yp-block-profile-03-link) {
    align-self: start;
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }

  :global(.yp-block-profile-03-work) {
    border-block-start-color: var(--border);
    border-block-start-style: solid;
    border-block-start-width: 1px;
    gap: calc(var(--spacing) * 2);
    padding-block-start: calc(var(--spacing) * 4);
  }
</style>
