<script module lang="ts">
  import type { MemberEntry } from "./member-shared"
  import type { ComponentProps } from "svelte"
  import { Badge } from "@registry/providers/ark-ui-svelte/components/ui/badge/index"

  const availabilityStyles = {
    Available: "success",
    Limited: "warning",
    Away: "secondary",
  } satisfies Record<
    MemberEntry["availability"],
    ComponentProps<typeof Badge>["variant"]
  >
</script>

<script lang="ts">
  let {
    value,
  }: {
    value: MemberEntry["availability"]
  } = $props()
</script>

<Badge variant={availabilityStyles[value]}>{value}</Badge>
