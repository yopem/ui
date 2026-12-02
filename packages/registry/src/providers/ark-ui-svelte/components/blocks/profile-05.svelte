<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import {
    Stat,
    StatLabel,
    StatValue,
  } from "@registry/providers/ark-ui-svelte/components/ui/stat/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"

  const styles = {
    page: "yp-block-profile-05-page",
    header: "yp-block-profile-05-header",
    detail: "yp-block-profile-05-detail",
    stats: "yp-block-profile-05-stats",
    stat: "yp-block-profile-05-stat",
  }
</script>

<script lang="ts">
  let {
    name = "Avery Morgan",
    period = "Last 30 days",
    published = 12,
    reviews = 8,
    activeDays = 19,
  }: {
    name?: string
    period?: string
    published?: number
    reviews?: number
    activeDays?: number
  } = $props()
</script>

<Stack class={styles.page}>
  <Stack class={styles.header}>
    <Heading>{name}: Activity</Heading><Text class={styles.detail}>
      {period}
    </Text>
  </Stack><Grid class={styles.stats}>
    <Stat class={styles.stat}>
      <StatLabel>Posts published</StatLabel><StatValue>{published}</StatValue>
    </Stat><Stat class={styles.stat}>
      <StatLabel>Reviews completed</StatLabel><StatValue>{reviews}</StatValue>
    </Stat><Stat class={styles.stat}>
      <StatLabel>Active days</StatLabel><StatValue>{activeDays}</StatValue>
    </Stat>
  </Grid>
</Stack>

<style>
  :global(.yp-block-profile-05-page) {
    max-inline-size: 48rem;
    margin-inline: auto;
    overflow-wrap: anywhere;
  }

  :global(.yp-block-profile-05-header) {
    padding: calc(var(--spacing) * 6);
    gap: var(--spacing);
  }

  :global(.yp-block-profile-05-detail) {
    color: var(--muted-foreground);
  }

  :global(.yp-block-profile-05-stats) {
    background-color: var(--border);
    border-color: var(--border);
    border-style: solid;
    border-width: 1px;
    border-radius: var(--radius);
    gap: 1px;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
    overflow: hidden;
  }

  :global(.yp-block-profile-05-stat) {
    background-color: var(--card);
    padding: calc(var(--spacing) * 6);
  }
</style>
