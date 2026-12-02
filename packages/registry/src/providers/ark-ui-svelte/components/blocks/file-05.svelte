<script module lang="ts">
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Clipboard } from "@registry/providers/ark-ui-svelte/components/ui/clipboard/index"
  import { FileUpload } from "@registry/providers/ark-ui-svelte/components/ui/file-upload/index"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Label } from "@registry/providers/ark-ui-svelte/components/ui/label/index"
  import { Textarea } from "@registry/providers/ark-ui-svelte/components/ui/textarea/index"
  import { fileStyles } from "./file-shared"
  import "./file-shared.css"

  const styles = {
    manifest: "yp-block-file-05-manifest",
    action: "yp-block-file-05-action",
  }
</script>

<script lang="ts">
  const manifestId = $props.id()

  let files = $state<File[]>([])

  const manifest = $derived(
    JSON.stringify(
      files.map(({ name, size }) => ({ name, bytes: size })),
      null,
      2,
    ),
  )

  function setFiles(value: typeof files) {
    files = value
  }
</script>

<Stack class={fileStyles.root}>
  <Stack class={fileStyles.intro}>
    <Heading>Make a file manifest</Heading><Text class={fileStyles.muted}>
      Make a JSON list of names and sizes. The list does not contain file
      contents.
    </Text>
  </Stack><Grid class={fileStyles.split}>
    <FileUpload
      data-block-hover="file"
      label="Manifest files"
      maxFiles={10}
      multiple
      onValueChange={setFiles}
    >
      Select up to 10 files to add to the list.
    </FileUpload><Stack class={fileStyles.surface}>
      <Stack class={fileStyles.intro}>
        <Label for={manifestId}>JSON manifest</Label><Textarea
          id={manifestId}
          readonly
          rows={7}
          value={manifest}
          class={styles.manifest}
        />
      </Stack>
      {#if files.length === 0}
        <Button disabled class={styles.action}>Copy manifest</Button>
      {:else}
        <Clipboard
          data-block-hover="control"
          label="Copy manifest"
          value={manifest}
          class={styles.action}
        >
          Copy manifest
        </Clipboard>
      {/if}
    </Stack>
  </Grid>
</Stack>

<style>
  :global(.yp-block-file-05-manifest) {
    font-family: var(--font-mono, "Geist Mono", monospace);
  }

  :global(.yp-block-file-05-action) {
    align-self: start;
  }
</style>
