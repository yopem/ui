<script lang="ts">
  import type { ProjectEntry } from "./project-shared"
  import DirectoryLink from "./directory-link.svelte"

  let { entry }: { entry: ProjectEntry } = $props()
</script>

{#if entry.href}<DirectoryLink href={entry.href}>
    {entry.name}
  </DirectoryLink>{:else}{entry.name}{/if}
