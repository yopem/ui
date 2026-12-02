<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Wrap } from "@registry/providers/ark-ui-svelte/components/ui/wrap/index"
  import { Switch } from "@registry/providers/ark-ui-svelte/components/ui/switch/index"
  import { styles } from "./notification-01"
  import "./notification-01.css"

  const options = [
    {
      name: "Email notifications",
      description: "Send a copy to your inbox.",
      enabled: true,
    },
    {
      name: "Browser notifications",
      description: "Show alerts while the browser is open.",
      enabled: false,
    },
    {
      name: "In-app notifications",
      description: "Show alerts in the workspace inbox.",
      enabled: true,
    },
  ]
</script>

<script lang="ts">
  let { name, description, enabled }: (typeof options)[number] = $props()
</script>

<Wrap class={styles.row}>
  <Stack class={styles.compact}>
    <Text>{name}</Text><Text class={styles.muted}>{description}</Text>
  </Stack><Switch
    data-block-hover="control"
    aria-label={name}
    defaultChecked={enabled}
  />
</Wrap>
