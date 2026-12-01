"use client"

import { Clipboard } from "@registry/components/ui/clipboard"
import { FileUpload } from "@registry/components/ui/file-upload"
import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Label } from "@registry/providers/base-ui/components/ui/label"
import { Textarea } from "@registry/providers/base-ui/components/ui/textarea"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId, useState } from "react"

import { fileStyles } from "./file-shared"

const styles = stylex.create({
  manifest: { fontFamily: tokens["--font-mono"] },
  action: { alignSelf: "start" },
})

export function File05() {
  const manifestId = useId()
  const [files, setFiles] = useState<File[]>([])

  const manifest = JSON.stringify(
    files.map(({ name, size }) => ({ name, bytes: size })),
    null,
    2,
  )

  return (
    <Stack xstyle={fileStyles.root}>
      <Stack xstyle={fileStyles.intro}>
        <Heading>Make a file manifest</Heading>
        <Text xstyle={fileStyles.muted}>
          Make a JSON list of names and sizes. The list does not contain file
          contents.
        </Text>
      </Stack>
      <Grid xstyle={fileStyles.split}>
        <FileUpload
          data-block-hover="file"
          label="Manifest files"
          maxFiles={10}
          multiple
          onValueChange={setFiles}
        >
          Select up to 10 files to add to the list.
        </FileUpload>
        <Stack xstyle={fileStyles.surface}>
          <Stack xstyle={fileStyles.intro}>
            <Label htmlFor={manifestId}>JSON manifest</Label>
            <Textarea
              id={manifestId}
              readOnly
              rows={7}
              value={manifest}
              xstyle={styles.manifest}
            />
          </Stack>
          <Clipboard
            data-block-hover="control"
            aria-label="Copy manifest"
            disabled={files.length === 0}
            value={manifest}
            xstyle={styles.action}
          >
            Copy manifest
          </Clipboard>
        </Stack>
      </Grid>
    </Stack>
  )
}
