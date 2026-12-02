<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Switch } from "@registry/providers/ark-ui-svelte/components/ui/switch/index"

  const styles = {
    cluster: "yp-block-security-02-cluster",
    itemTitle: "yp-block-security-02-item-title",
    layout: "yp-block-security-02-layout",
    row: "yp-block-security-02-row",
    muted: "yp-block-security-02-muted",
  }
</script>

<script lang="ts">
  const id = $props.id()
</script>

<Grid class={styles.layout}>
  <Stack>
    <Heading>Security alerts</Heading><Text class={styles.muted}>
      Choose which events to follow. These preferences reset when you leave this
      example.
    </Text>
  </Stack><Card>
    <CardPanel>
      <Stack>
        <Grid class={styles.row}>
          <Stack class={styles.cluster}>
            <Text id={`${id}-sign-in`} class={styles.itemTitle}>
              New sign-ins
            </Text><Text class={styles.muted}>
              A device signs in for the first time.
            </Text>
          </Stack><Switch
            data-block-hover="control"
            aria-labelledby={`${id}-sign-in`}
            defaultChecked
          />
        </Grid><Grid class={styles.row}>
          <Stack class={styles.cluster}>
            <Text id={`${id}-summary`} class={styles.itemTitle}>
              Weekly summary
            </Text><Text class={styles.muted}>
              A weekly summary of sign-in activity.
            </Text>
          </Stack><Switch
            data-block-hover="control"
            aria-labelledby={`${id}-summary`}
          />
        </Grid>
      </Stack>
    </CardPanel>
  </Card>
</Grid>

<style>
  :global(.yp-block-security-02-cluster) {
    gap: var(--spacing);
  }

  :global(.yp-block-security-02-item-title) {
    font-weight: 600;
  }

  :global(.yp-block-security-02-layout) {
    align-items: start;
    gap: calc(var(--spacing) * 6);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
    margin-inline: auto;
    max-inline-size: 48rem;
  }

  :global(.yp-block-security-02-row) {
    align-items: center;
    gap: calc(var(--spacing) * 4);
    grid-template-columns: minmax(0, 1fr) auto;
  }

  :global(.yp-block-security-02-muted) {
    color: var(--muted-foreground);
  }
</style>
