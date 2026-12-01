"use client"

import { FileUpload } from "@registry/components/ui/file-upload"
import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

import { fileStyles } from "./file-shared"

export function File03() {
  const [source, setSource] = useState<File[]>([])
  const [reference, setReference] = useState<File[]>([])

  const sourceReady = source.length > 0
  const referenceReady = reference.length > 0

  const readiness = sourceReady
    ? referenceReady
      ? "Both images are selected."
      : "Select a reference image."
    : referenceReady
      ? "Select a source image."
      : "No images selected for this pair."

  return (
    <Stack xstyle={fileStyles.root}>
      <Stack xstyle={fileStyles.intro}>
        <Heading>Pair two images</Heading>
        <Text xstyle={fileStyles.muted}>
          Keep the source and reference in separate slots for a review.
        </Text>
      </Stack>
      <Grid xstyle={fileStyles.split}>
        <FileUpload
          data-block-hover="file"
          accept=".png,.jpg,.jpeg,.webp"
          label="Source image"
          onValueChange={setSource}
        >
          Choose the image you plan to edit.
        </FileUpload>
        <FileUpload
          data-block-hover="file"
          accept=".png,.jpg,.jpeg,.webp"
          label="Reference image"
          onValueChange={setReference}
        >
          Choose the image you want to use as a reference.
        </FileUpload>
      </Grid>
      <output {...stylex.props(fileStyles.surface)}>
        {readiness} No files leave this device.
      </output>
    </Stack>
  )
}
