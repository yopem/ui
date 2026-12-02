<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Steps, StepsItem } from "@registry/providers/ark-ui-svelte/components/ui/steps/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"

  const styles = {
    page: "yp-block-onboarding-01-page",
    intro: "yp-block-onboarding-01-intro",
    plan: "yp-block-onboarding-01-plan",
    action: "yp-block-onboarding-01-action",
  }
</script>

<script lang="ts">
  let {
    workspace = "Studio North",
    onContinue,
  }: {
    workspace?: string
    onContinue?: () => void
  } = $props()
</script>

<Grid class={styles.page}>
  <Stack class={styles.intro}>
    <Heading>Welcome to {workspace}</Heading><Text>
      Set up a place for your team to work together.
    </Text>{#if onContinue}<Button
        data-block-hover="control"
        type="button"
        onclick={onContinue}
        class={styles.action}
      >
        Start setup
      </Button>{/if}
  </Stack><Stack class={styles.plan}>
    <Text>Setup plan</Text><Steps>
      <StepsItem>Name your workspace</StepsItem><StepsItem>
        Set your role
      </StepsItem><StepsItem>Invite your team</StepsItem>
    </Steps>
  </Stack>
</Grid>

<style>
  :global(.yp-block-onboarding-01-page) {
    background-color: var(--secondary);
    border-radius: var(--radius);
    gap: 1px;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
    margin-inline: auto;
    max-inline-size: 58rem;
    overflow: hidden;
    overflow-wrap: anywhere;
  }

  :global(.yp-block-onboarding-01-intro) {
    justify-content: center;
    padding: clamp(1.25rem, 5vw, 3rem);
  }

  :global(.yp-block-onboarding-01-plan) {
    background-color: var(--card);
    justify-content: center;
    padding: clamp(1.25rem, 5vw, 3rem);
  }

  :global(.yp-block-onboarding-01-action) {
    align-self: start;
  }
</style>
