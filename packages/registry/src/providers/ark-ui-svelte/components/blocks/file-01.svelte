<script module lang="ts">
  import { FileUpload } from "@registry/providers/ark-ui-svelte/components/ui/file-upload/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { fileStyles } from "./file-shared"
  import "./file-shared.css"

  const layout = [fileStyles.root, fileStyles.compact]
</script>

<script lang="ts">
  let {
    onDocumentChange,
  }: {
    onDocumentChange?: (document: File | null) => void
  } = $props()

  let document = $state<File | null>(null)

  const selectDocument = (files: File[]) => {
    const file = files[0] ?? null

    setDocument(file)
    onDocumentChange?.(file)
  }

  function setDocument(value: typeof document) {
    document = value
  }
</script>

<Stack class={layout}>
  <Stack class={fileStyles.intro}>
    <Heading>Choose a review copy</Heading><Text class={fileStyles.muted}>
      Select the PDF you want to review. The file stays on this device.
    </Text>
  </Stack><FileUpload
    data-block-hover="file"
    accept=".pdf"
    label="Review PDF"
    maxSize={5 * 1024 * 1024}
    onValueChange={selectDocument}
  >
    Choose one PDF, up to 5 MiB. A new file replaces the current file.
  </FileUpload>{#if document}<Text class={fileStyles.small}>
      Size: {document.size.toLocaleString("en")}bytes
    </Text>{/if}
</Stack>
