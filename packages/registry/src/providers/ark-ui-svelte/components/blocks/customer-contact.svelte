<script lang="ts">
  import type { CustomerEntry } from "./customer-shared"
  import DirectoryLink from "./directory-link.svelte"

  let { entry }: { entry: CustomerEntry } = $props()
</script>

<DirectoryLink href={`mailto:${entry.email}`}>{entry.email}</DirectoryLink>
