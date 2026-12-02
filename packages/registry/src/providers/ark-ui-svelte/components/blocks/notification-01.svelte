<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import DeliveryChannel from "./delivery-channel.svelte"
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

<Card class={styles.card}>
  <CardPanel>
    <Stack>
      <Heading>Delivery channels</Heading><Text class={styles.muted}>
        Choose where this preview shows notifications.
      </Text><Stack>
        {#each options as option (option.name)}
          <DeliveryChannel {...option} />
        {/each}
      </Stack>
    </Stack>
  </CardPanel>
</Card>
