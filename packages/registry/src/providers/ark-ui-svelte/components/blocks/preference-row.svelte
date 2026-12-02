<script module lang="ts">
  import { clsx } from "clsx"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Strong } from "@registry/providers/ark-ui-svelte/components/ui/strong/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Switch } from "@registry/providers/ark-ui-svelte/components/ui/switch/index"
  import { integrationStyles } from "./integration-shared"
  import "./integration-shared.css"
  import { styles } from "./integration-02"
  import "./integration-02.css"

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
    option,
    labelId,
    checked,
    onChange,
  }: {
    option: (typeof options)[number]
    labelId: string
    checked: boolean
    onChange: (key: keyof Preferences, checked: boolean) => void
  } = $props()

  const changePreference = (detail: boolean | { checked: boolean }) => {
    onChange(
      option.key,
      detail === true || (detail !== false && detail.checked),
    )
  }
</script>

<Grid class={styles.row}>
  <Stack class={integrationStyles.tight}>
    <Text id={labelId}><Strong>{option.label}</Strong></Text><Text
      class={clsx(integrationStyles.muted, integrationStyles.small)}
    >
      {option.description}
    </Text>
  </Stack><Switch
    data-block-hover="control"
    aria-labelledby={labelId}
    {checked}
    onCheckedChange={changePreference}
  />
</Grid>
