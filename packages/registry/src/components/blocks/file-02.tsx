"use client"

import { FileUpload } from "@registry/components/ui/file-upload"
import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Strong } from "@registry/components/ui/strong"
import { Text } from "@registry/components/ui/text"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

import { fileStyles } from "./file-shared"

const styles = stylex.create({
  columns: {
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      "@media (min-width: 640px)": "minmax(0, 2fr) minmax(0, 1fr)",
    },
  },
  count: { color: tokens["--foreground"], fontSize: "2rem", lineHeight: 1.2 },
})

export function File02() {
  const [files, setFiles] = useState<File[]>([])
  const totalBytes = files.reduce((total, file) => total + file.size, 0)

  return (
    <Stack xstyle={fileStyles.root}>
      <Stack xstyle={fileStyles.intro}>
        <Heading>Prepare a batch</Heading>
        <Text xstyle={fileStyles.muted}>
          Collect related files and check their total size before handoff.
        </Text>
      </Stack>
      <Grid xstyle={[fileStyles.split, styles.columns]}>
        <FileUpload
          data-block-hover="file"
          label="Batch files"
          maxFiles={8}
          maxSize={10 * 1024 * 1024}
          multiple
          onValueChange={setFiles}
        >
          Select up to eight files. Each file can be up to 10 MiB.
        </FileUpload>
        <Stack xstyle={fileStyles.surface}>
          <Text>
            <Strong>Batch total</Strong>
          </Text>
          <Text xstyle={styles.count}>
            {totalBytes.toLocaleString("en")} bytes
          </Text>
          <Text xstyle={[fileStyles.muted, fileStyles.small]}>
            Only the files in the current selection count. Nothing is sent.
          </Text>
        </Stack>
      </Grid>
    </Stack>
  )
}
