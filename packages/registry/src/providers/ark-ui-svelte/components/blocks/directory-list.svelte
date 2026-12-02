<script module lang="ts">
  import { clsx } from "clsx"
  import type { Snippet } from "svelte"
  import type { ClassValue } from "svelte/elements"
  import { List, ListItem } from "@registry/providers/ark-ui-svelte/components/ui/list/index"
  import { styles } from "./member-directory-shared"
  import "./member-directory-shared.css"

  interface DirectoryListProps<Entry> {
    entries: readonly Entry[]
    renderEntry: Snippet<[Entry]>
    class?: ClassValue
    itemClass?: ClassValue
  }
</script>

<script lang="ts" generics="Entry extends { id: string }">
  let {
    entries,
    renderEntry,
    class: xstyle,
    itemClass,
  }: DirectoryListProps<Entry> = $props()
</script>

{#if entries.length}<List class={clsx(styles.list, xstyle)}>
    {#each entries as entry (entry.id)}
      <ListItem class={itemClass}>{@render renderEntry(entry)}</ListItem>
    {/each}
  </List>{/if}
