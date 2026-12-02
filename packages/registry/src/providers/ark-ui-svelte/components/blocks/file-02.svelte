<script module lang="ts">
  import { clsx } from "clsx"
  import { FileUpload } from "@registry/providers/ark-ui-svelte/components/ui/file-upload/index"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Strong } from "@registry/providers/ark-ui-svelte/components/ui/strong/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { fileStyles } from "./file-shared"
  import "./file-shared.css"

  const styles = {
    columns: "yp-block-file-02-columns",
    count: "yp-block-file-02-count",
  }
</script>

<script lang="ts">
  let files = $state<File[]>([])

  const totalBytes = $derived(
    files.reduce((total, file) => total + file.size, 0),
  )

  function setFiles(value: typeof files) {
    files = value
  }
</script>

<Stack class={fileStyles.root}>
  <Stack class={fileStyles.intro}>
    <Heading>Prepare a batch</Heading><Text class={fileStyles.muted}>
      Collect related files and check their total size before handoff.
    </Text>
  </Stack><Grid class={clsx(fileStyles.split, styles.columns)}>
    <FileUpload
      data-block-hover="file"
      label="Batch files"
      maxFiles={8}
      maxSize={10 * 1024 * 1024}
      multiple
      onValueChange={setFiles}
    >
      Select up to eight files. Each file can be up to 10 MiB.
    </FileUpload><Stack class={fileStyles.surface}>
      <Text><Strong>Batch total</Strong></Text><Text class={styles.count}>
        {totalBytes.toLocaleString("en")}bytes
      </Text><Text class={clsx(fileStyles.muted, fileStyles.small)}>
        Only the files in the current selection count. Nothing is sent.
      </Text>
    </Stack>
  </Grid>
</Stack>

<style>
  :global(.yp-block-file-02-columns) {
    grid-template-columns: minmax(0, 1fr);
  }

  @media (min-width: 640px) {
    :global(.yp-block-file-02-columns) {
      grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    }
  }

  :global(.yp-block-file-02-count) {
    color: var(--foreground);
    font-size: 2rem;
    line-height: 1.2;
  }
</style>
