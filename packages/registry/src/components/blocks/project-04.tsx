"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { ProjectDirectoryProps, ProjectEntry } from "./project-shared"

import {
  DirectoryEmpty,
  DirectoryFrame,
  DirectoryTable,
  directoryStyles,
} from "./member-directory-shared"
import { ProjectName, ProjectStatus, projectEntries } from "./project-shared"

const styles = stylex.create({
  progress: {
    accentColor: tokens["--accent-solid"],
    blockSize: "0.875rem",
    inlineSize: "100%",
  },
})

const columns = [
  {
    label: "Project",
    render: (entry: ProjectEntry) => <ProjectName entry={entry} />,
  },
  {
    label: "Stage",
    render: (entry: ProjectEntry) => <ProjectStatus value={entry.status} />,
  },
  {
    label: "Progress",
    render: (entry: ProjectEntry) => (
      <Stack xstyle={directoryStyles.tight}>
        <Text aria-hidden="true" xstyle={directoryStyles.meta}>
          {entry.progress}%
        </Text>
        <progress
          aria-label={`${entry.name} progress`}
          max={100}
          value={entry.progress}
          {...stylex.props(styles.progress)}
        />
      </Stack>
    ),
  },
]

export function Project04({
  title = "Project progress",
  entries = projectEntries,
}: ProjectDirectoryProps = {}) {
  return (
    <DirectoryFrame
      title={title}
      description="Compare completion across the project portfolio."
    >
      {entries.length ? (
        <DirectoryTable title={title} entries={entries} columns={columns} />
      ) : (
        <DirectoryEmpty>No projects.</DirectoryEmpty>
      )}
    </DirectoryFrame>
  )
}
