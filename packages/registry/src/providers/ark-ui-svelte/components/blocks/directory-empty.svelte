<script lang="ts">
  import type { Snippet } from "svelte"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { directoryStyles } from "./member-directory-shared"
  import "./member-directory-shared.css"

  let { children }: { children: Snippet } = $props()
</script>

<Text class={directoryStyles.meta}>{@render children()}</Text>
