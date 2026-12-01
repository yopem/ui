"use client"

import { FileUpload } from "@registry/components/ui/file-upload"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { useState } from "react"

import { fileStyles } from "./file-shared"

const layout = [fileStyles.root, fileStyles.compact]

export function File01({
  onDocumentChange,
}: {
  onDocumentChange?: (document: File | null) => void
} = {}) {
  const [document, setDocument] = useState<File | null>(null)

  const selectDocument = useEventCallback((files: File[]) => {
    const file = files[0] ?? null

    setDocument(file)
    onDocumentChange?.(file)
  })

  return (
    <Stack xstyle={layout}>
      <Stack xstyle={fileStyles.intro}>
        <Heading>Choose a review copy</Heading>
        <Text xstyle={fileStyles.muted}>
          Select the PDF you want to review. The file stays on this device.
        </Text>
      </Stack>
      <FileUpload
        data-block-hover="file"
        accept=".pdf"
        label="Review PDF"
        maxSize={5 * 1024 * 1024}
        onValueChange={selectDocument}
      >
        Choose one PDF, up to 5 MiB. A new file replaces the current file.
      </FileUpload>
      {document && (
        <Text xstyle={fileStyles.small}>
          Size: {document.size.toLocaleString("en")} bytes
        </Text>
      )}
    </Stack>
  )
}
