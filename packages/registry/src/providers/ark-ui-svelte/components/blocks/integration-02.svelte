<script module lang="ts">
  import { clsx } from "clsx"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { integrationStyles } from "./integration-shared"
  import "./integration-shared.css"
  import PreferenceRow from "./preference-row.svelte"

  const options = [
    {
      key: "failures",
      label: "Failed runs",
      description: "Include a notice when a run needs attention.",
    },
    {
      key: "recovery",
      label: "Recovered runs",
      description: "Include a notice when a retry succeeds.",
    },
    {
      key: "digest",
      label: "Weekly summary",
      description: "Include a count of runs at the end of each week.",
    },
  ] as const

  type Preferences = Record<(typeof options)[number]["key"], boolean>
</script>

<script lang="ts">
  let {
    onPreferencesChange,
  }: { onPreferencesChange?: (preferences: Preferences) => void } = $props()

  const id = $props.id()

  let preferences = $state<Preferences>({
    failures: true,
    recovery: false,
    digest: false,
  })

  const updatePreference = (key: keyof Preferences, checked: boolean) => {
    const next = { ...preferences, [key]: checked }
    setPreferences(next)
    onPreferencesChange?.(next)
  }

  function setPreferences(value: typeof preferences) {
    preferences = value
  }
</script>

<Stack class={clsx(integrationStyles.root, integrationStyles.narrow)}>
  <Stack class={integrationStyles.tight}>
    <Heading>Set notification preferences</Heading><Text
      class={integrationStyles.muted}
    >
      Choose what to include in a notification plan. This block sends no
      notices.
    </Text>
  </Stack><Stack class={clsx(integrationStyles.panel, integrationStyles.tight)}>
    {#each options as option (option.key)}
      <PreferenceRow
        {option}
        labelId={`${id}-${option.key}`}
        checked={preferences[option.key]}
        onChange={updatePreference}
      />
    {/each}
  </Stack><output
    class={clsx(integrationStyles.muted, integrationStyles.small)}
  >
    {Object.values(preferences).filter(Boolean).length}of {options.length}{" "}options
    selected.
  </output>
</Stack>
