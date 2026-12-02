<script module lang="ts">
  import { SvelteSet } from "svelte/reactivity"
  import { clsx } from "clsx"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Steps, StepsItem } from "@registry/providers/ark-ui-svelte/components/ui/steps/index"
  import { Strong } from "@registry/providers/ark-ui-svelte/components/ui/strong/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { integrationStyles } from "./integration-shared"
  import "./integration-shared.css"
  import SetupCheckbox from "./setup-checkbox.svelte"
  import { styles } from "./integration-05"
  import "./integration-05.css"

  const checks = [
    {
      id: "owner",
      label: "Assign an owner",
      description:
        "Name the person who will review results and handle failures.",
    },
    {
      id: "access",
      label: "Review access",
      description:
        "List the permissions the integration needs. Remove permissions it does not need.",
    },
    {
      id: "cases",
      label: "Plan a test run",
      description:
        "Write one success case and one failure case for a test environment.",
    },
  ] as const

  type CheckId = (typeof checks)[number]["id"]
</script>

<script lang="ts">
  const id = $props.id()

  const completed = new SvelteSet<CheckId>()

  const nextCheck = $derived(checks.find((check) => !completed.has(check.id)))

  const updateCheck = (checkId: CheckId, checked: boolean) => {
    if (checked) completed.add(checkId)
    else completed.delete(checkId)
  }
</script>

<Grid class={clsx(integrationStyles.root, integrationStyles.split)}>
  <Stack
    class={clsx(
      integrationStyles.panel,
      integrationStyles.mutedPanel,
      styles.sidebar,
    )}
  >
    <Heading>Plan integration setup</Heading><Text
      class={integrationStyles.muted}
    >
      Mark the checks you completed. This list does not connect to an account.
    </Text><output>
      <Strong>{completed.size} of {checks.length} checks complete.</Strong>
    </output>
  </Stack><Steps aria-label="Setup checks">
    {#each checks as check (check.id)}
      {@const checked = completed.has(check.id)}
      {@const labelId = `${id}-${check.id}`}<StepsItem
        data-status={checked
          ? "completed"
          : check === nextCheck
            ? "current"
            : "upcoming"}
        aria-current={check === nextCheck ? "step" : undefined}
        class={styles.step}
      >
        <Grid class={styles.row}>
          <Stack class={integrationStyles.tight}>
            <Text id={labelId}><Strong>{check.label}</Strong></Text><Text
              class={clsx(integrationStyles.small, integrationStyles.muted)}
            >
              {check.description}
            </Text>
          </Stack><SetupCheckbox
            checkId={check.id}
            {labelId}
            {checked}
            onChange={updateCheck}
          />
        </Grid>
      </StepsItem>
    {/each}
  </Steps>
</Grid>
