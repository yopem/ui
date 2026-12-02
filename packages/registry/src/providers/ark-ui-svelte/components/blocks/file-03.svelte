<script lang="ts">
  import { FileUpload } from "@registry/providers/ark-ui-svelte/components/ui/file-upload/index"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { fileStyles } from "./file-shared"
  import "./file-shared.css"

  let source = $state<File[]>([])

  let reference = $state<File[]>([])

  const sourceReady = $derived(source.length > 0)

  const referenceReady = $derived(reference.length > 0)

  const readiness = $derived(
    sourceReady
      ? referenceReady
        ? "Both images are selected."
        : "Select a reference image."
      : referenceReady
        ? "Select a source image."
        : "No images selected for this pair.",
  )

  function setSource(value: typeof source) {
    source = value
  }

  function setReference(value: typeof reference) {
    reference = value
  }
</script>

<Stack class={fileStyles.root}>
  <Stack class={fileStyles.intro}>
    <Heading>Pair two images</Heading><Text class={fileStyles.muted}>
      Keep the source and reference in separate slots for a review.
    </Text>
  </Stack><Grid class={fileStyles.split}>
    <FileUpload
      data-block-hover="file"
      accept=".png,.jpg,.jpeg,.webp"
      label="Source image"
      onValueChange={setSource}
    >
      Choose the image you plan to edit.
    </FileUpload><FileUpload
      data-block-hover="file"
      accept=".png,.jpg,.jpeg,.webp"
      label="Reference image"
      onValueChange={setReference}
    >
      Choose the image you want to use as a reference.
    </FileUpload>
  </Grid><output class={fileStyles.surface}>
    {readiness} No files leave this device.
  </output>
</Stack>
