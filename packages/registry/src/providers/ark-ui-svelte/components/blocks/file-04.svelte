<script lang="ts">
  import { clsx } from "clsx"
  import { FileUpload } from "@registry/providers/ark-ui-svelte/components/ui/file-upload/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Input } from "@registry/providers/ark-ui-svelte/components/ui/input/index"
  import { Label } from "@registry/providers/ark-ui-svelte/components/ui/label/index"
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@registry/providers/ark-ui-svelte/components/ui/table/index"
  import { fileStyles } from "./file-shared"
  import "./file-shared.css"

  const searchId = $props.id()

  let files = $state<File[]>([])

  let query = $state("")

  const visibleFiles = $derived(
    files.filter((file) =>
      file.name.toLowerCase().includes(query.trim().toLowerCase()),
    ),
  )

  const changeQuery = (event: Event & { currentTarget: HTMLInputElement }) => {
    setQuery(event.currentTarget.value)
  }

  function setFiles(value: typeof files) {
    files = value
  }

  function setQuery(value: typeof query) {
    query = value
  }
</script>

<Stack class={fileStyles.root}>
  <Stack class={fileStyles.intro}>
    <Heading>Inspect a file inventory</Heading><Text class={fileStyles.muted}>
      Find a file by name and check its reported type and size.
    </Text>
  </Stack><FileUpload
    data-block-hover="file"
    label="Inventory files"
    maxFiles={12}
    multiple
    onValueChange={setFiles}
  >
    Add up to 12 local files to the inventory. Nothing is sent.
  </FileUpload><Stack class={fileStyles.surface}>
    <Stack class={fileStyles.intro}>
      <Label for={searchId}>Filter file names</Label><Input
        id={searchId}
        type="search"
        value={query}
        oninput={changeQuery}
      />
    </Stack><output class={clsx(fileStyles.small, fileStyles.muted)}>
      {#if files.length === 0}{"Select files to start the inventory."}{:else}{`${visibleFiles.length} of ${files.length} files shown.`}{/if}
    </output>{#if visibleFiles.length > 0}<Table
        aria-label="Local file inventory"
        rowBorders
      >
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Name</TableHead><TableHead scope="col">
              Reported type
            </TableHead><TableHead scope="col">Bytes</TableHead>
          </TableRow>
        </TableHeader><TableBody>
          {#each visibleFiles as file (JSON.stringify( [file.name, file.size, file.lastModified, file.type] ))}
            <TableRow>
              <TableCell>{file.name}</TableCell><TableCell>
                {file.type || "Unknown"}
              </TableCell><TableCell>
                {file.size.toLocaleString("en")}
              </TableCell>
            </TableRow>
          {/each}
        </TableBody>
      </Table>{/if}
  </Stack>
</Stack>
