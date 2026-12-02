<script module lang="ts">
  import type { CustomerEntry } from "./customer-shared"
  import type { ComponentProps } from "svelte"
  import { Badge } from "@registry/providers/ark-ui-svelte/components/ui/badge/index"

  const healthStyles = {
    Healthy: "success",
    "Needs attention": "warning",
    Onboarding: "info",
  } satisfies Record<
    CustomerEntry["health"],
    ComponentProps<typeof Badge>["variant"]
  >
</script>

<script lang="ts">
  let { value }: { value: CustomerEntry["health"] } = $props()
</script>

<Badge variant={healthStyles[value]}>{value}</Badge>
