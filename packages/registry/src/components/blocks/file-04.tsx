"use client"

import type { ChangeEvent } from "react"

import { FileUpload } from "@registry/components/ui/file-upload"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Input } from "@registry/providers/base-ui/components/ui/input"
import { Label } from "@registry/providers/base-ui/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@registry/providers/base-ui/components/ui/table"
import * as stylex from "@stylexjs/stylex"
import { useId, useState } from "react"

import { fileStyles } from "./file-shared"

export function File04() {
  const searchId = useId()
  const [files, setFiles] = useState<File[]>([])
  const [query, setQuery] = useState("")

  const visibleFiles = files.filter((file) =>
    file.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  const changeQuery = useEventCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setQuery(event.currentTarget.value)
    },
  )

  return (
    <Stack xstyle={fileStyles.root}>
      <Stack xstyle={fileStyles.intro}>
        <Heading>Inspect a file inventory</Heading>
        <Text xstyle={fileStyles.muted}>
          Find a file by name and check its reported type and size.
        </Text>
      </Stack>
      <FileUpload
        data-block-hover="file"
        label="Inventory files"
        maxFiles={12}
        multiple
        onValueChange={setFiles}
      >
        Add up to 12 local files to the inventory. Nothing is sent.
      </FileUpload>
      <Stack xstyle={fileStyles.surface}>
        <Stack xstyle={fileStyles.intro}>
          <Label htmlFor={searchId}>Filter file names</Label>
          <Input
            id={searchId}
            type="search"
            value={query}
            onChange={changeQuery}
          />
        </Stack>
        <output {...stylex.props(fileStyles.small, fileStyles.muted)}>
          {files.length === 0
            ? "Select files to start the inventory."
            : `${visibleFiles.length} of ${files.length} files shown.`}
        </output>
        {visibleFiles.length > 0 && (
          <Table aria-label="Local file inventory" rowBorders>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">Name</TableHead>
                <TableHead scope="col">Reported type</TableHead>
                <TableHead scope="col">Bytes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visibleFiles.map((file) => (
                <TableRow
                  key={JSON.stringify([
                    file.name,
                    file.size,
                    file.lastModified,
                    file.type,
                  ])}
                >
                  <TableCell>{file.name}</TableCell>
                  <TableCell>{file.type || "Unknown"}</TableCell>
                  <TableCell>{file.size.toLocaleString("en")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Stack>
    </Stack>
  )
}
