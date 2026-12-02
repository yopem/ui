<script module lang="ts">
  import type { Snippet } from "svelte"
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@registry/providers/ark-ui-svelte/components/ui/table/index"
  import { styles } from "./member-directory-shared"
  import "./member-directory-shared.css"

  interface DirectoryTableProps<Entry> {
    title: string
    entries: readonly Entry[]
    columns: readonly { label: string; render: Snippet<[Entry]> }[]
  }
</script>

<script lang="ts" generics="Entry extends { id: string }">
  let { title, entries, columns }: DirectoryTableProps<Entry> = $props()
</script>

{#if entries.length}<Table aria-label={title} rowBorders>
    <TableHeader>
      <TableRow>
        {#each columns as { label } (label)}
          <TableHead scope="col" class={styles.cell}>{label}</TableHead>
        {/each}
      </TableRow>
    </TableHeader><TableBody>
      {#each entries as entry (entry.id)}
        <TableRow>
          {#each columns as { label, render } (label)}
            <TableCell class={styles.cell}>{@render render(entry)}</TableCell>
          {/each}
        </TableRow>
      {/each}
    </TableBody>
  </Table>{/if}
