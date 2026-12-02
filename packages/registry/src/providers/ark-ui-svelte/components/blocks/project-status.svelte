<script module lang="ts">
  import type { ProjectEntry } from "./project-shared"
  import type { ComponentProps } from "svelte"
  import { Badge } from "@registry/providers/ark-ui-svelte/components/ui/badge/index"

  const statusStyles = {
    Planned: "secondary",
    "In progress": "info",
    Complete: "success",
  } satisfies Record<
    ProjectEntry["status"],
    ComponentProps<typeof Badge>["variant"]
  >
</script>

<script lang="ts">
  let { value }: { value: ProjectEntry["status"] } = $props()
</script>

<Badge variant={statusStyles[value]}>{value}</Badge>
