<script lang="ts">
  import type { MemberEntry } from "./member-shared"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import DirectoryLink from "./directory-link.svelte"
  import { directoryStyles } from "./member-directory-shared"
  import "./member-directory-shared.css"

  let { entry }: { entry: MemberEntry } = $props()
</script>

<Text class={directoryStyles.meta}>
  <DirectoryLink href={`mailto:${entry.email}`}>{entry.email}</DirectoryLink>
</Text>
